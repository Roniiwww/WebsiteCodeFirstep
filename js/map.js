// Interactive Volunteer Places Explorer backed by Leaflet + OpenStreetMap
(function (global) {
  'use strict';

  var Data = global.GiveBackData;
  var Store = global.GiveBackStore;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
  var LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  var leafletPromise = null;

  function loadLeaflet() {
    if (global.L && typeof global.L.map === 'function') {
      return Promise.resolve(global.L);
    }
    if (leafletPromise) return leafletPromise;

    leafletPromise = new Promise(function (resolve, reject) {
      if (!document.querySelector('link[data-gb-leaflet]')) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = LEAFLET_CSS;
        link.setAttribute('data-gb-leaflet', '1');
        document.head.appendChild(link);
      }
      var script = document.createElement('script');
      script.src = LEAFLET_JS;
      script.async = true;
      script.onload = function () { resolve(global.L); };
      script.onerror = function () { reject(new Error('Failed to load Leaflet map library')); };
      document.head.appendChild(script);
    });
    return leafletPromise;
  }

  function mountMap(containerId, options) {
    var root = document.getElementById(containerId);
    if (!root) return;

    var opts = options || {};
    var state = {
      searchText: '',
      selectedRadius: 0, // 0 = All worldwide
      referencePoint: null,
      locationLabel: opts.initialCity || 'Worldwide',
      gpsMessage: '',
      selectedOppId: null
    };

    var mapInstance = null;
    var markersLayer = null;

    var cityChipsHtml = Data.POPULAR_CITIES.slice(0, 8)
      .map(function (c) {
        return (
          '<button type="button" data-map-city="' + esc(c.name) + '" class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 transition">' +
          esc(c.name) + '</button>'
        );
      })
      .join('');

    root.innerHTML =
      '<div class="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">' +
        '<div class="p-5 sm:p-6 border-b border-slate-200 bg-slate-50/70 space-y-4">' +
          '<div class="flex flex-col md:flex-row md:items-center justify-between gap-4">' +
            '<div>' +
              '<div class="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">' +
                Icons.icon('compass', 'w-3.5 h-3.5') +
                '<span>Interactive Global Volunteer Explorer</span>' +
              '</div>' +
              '<h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">Discover Opportunities Near You or Worldwide</h2>' +
            '</div>' +
            '<div class="flex flex-wrap items-center gap-2">' +
              '<button type="button" id="gb-map-locate" class="h-9 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition">' +
                Icons.icon('navigation', 'w-3.5 h-3.5') + '<span>Use My GPS</span>' +
              '</button>' +
              '<button type="button" id="gb-map-world" class="h-9 px-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold inline-flex items-center gap-1.5 transition">' +
                Icons.icon('globe', 'w-3.5 h-3.5 text-emerald-600') + '<span>Show All Worldwide</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-1 sm:grid-cols-12 gap-3">' +
            '<div class="sm:col-span-6 relative">' +
              Icons.icon('search', 'w-4 h-4 text-slate-400 absolute left-3 top-2.5') +
              '<input type="text" id="gb-map-search" placeholder="Search city, country, or cause..." class="w-full h-9 pl-9 pr-3 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />' +
            '</div>' +
            '<div class="sm:col-span-3">' +
              '<select id="gb-map-radius" class="w-full h-9 px-3 text-xs bg-white border border-slate-300 rounded-xl font-semibold text-slate-700">' +
                '<option value="0">Distance: Any (Worldwide)</option>' +
                '<option value="25">Within 25 mi (40 km)</option>' +
                '<option value="100">Within 100 mi (160 km)</option>' +
                '<option value="500">Within 500 mi (800 km)</option>' +
              '</select>' +
            '</div>' +
            '<div class="sm:col-span-3 flex items-center justify-end text-xs font-bold text-slate-600" id="gb-map-count">Loading pins...</div>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-1.5">' +
            '<span class="text-[11px] font-bold text-slate-500 mr-1">Quick Cities:</span>' + cityChipsHtml +
          '</div>' +
          '<div id="gb-map-status" class="hidden text-xs text-blue-700 font-semibold"></div>' +
        '</div>' +
        '<div class="grid grid-cols-1 lg:grid-cols-12">' +
          '<div class="lg:col-span-8 h-[420px] sm:h-[480px] relative bg-slate-100">' +
            '<div id="gb-leaflet-canvas" class="w-full h-full z-10"></div>' +
          '</div>' +
          '<div id="gb-map-list" class="lg:col-span-4 h-[420px] sm:h-[480px] overflow-y-auto divide-y divide-slate-100 bg-white border-t lg:border-t-0 lg:border-l border-slate-200"></div>' +
        '</div>' +
      '</div>';

    function getFilteredList() {
      var list = typeof opts.getOpportunities === 'function' ? opts.getOpportunities() : Store.getOpportunities();
      var q = state.searchText.trim().toLowerCase();
      return list
        .map(function (o) {
          var coords = (o.lat && o.lng) ? { lat: o.lat, lng: o.lng } : Data.getCityCoordinates(o.city);
          var dist = state.referencePoint
            ? Data.calculateDistanceMiles(state.referencePoint.lat, state.referencePoint.lng, coords.lat, coords.lng)
            : null;
          return Object.assign({}, o, { lat: coords.lat, lng: coords.lng, distance: dist });
        })
        .filter(function (o) {
          if (q) {
            var match =
              o.title.toLowerCase().indexOf(q) !== -1 ||
              o.city.toLowerCase().indexOf(q) !== -1 ||
              o.country.toLowerCase().indexOf(q) !== -1 ||
              o.cause.toLowerCase().indexOf(q) !== -1;
            if (!match) return false;
          }
          if (state.referencePoint && state.selectedRadius > 0 && o.distance !== null) {
            return o.distance <= state.selectedRadius;
          }
          return true;
        })
        .sort(function (a, b) {
          if (a.distance !== null && b.distance !== null) return a.distance - b.distance;
          return (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0);
        });
    }

    function renderPinsAndList() {
      var list = getFilteredList();
      var countEl = document.getElementById('gb-map-count');
      if (countEl) countEl.textContent = list.length + ' opportunities shown';

      var listEl = document.getElementById('gb-map-list');
      if (listEl) {
        if (!list.length) {
          listEl.innerHTML =
            '<div class="p-6 text-center text-xs text-slate-500 space-y-2">' +
              '<p class="font-bold text-slate-700">No opportunities in this radius</p>' +
              '<p>Try widening the distance or clicking "Show All Worldwide".</p>' +
            '</div>';
        } else {
          listEl.innerHTML = list
            .slice(0, 35)
            .map(function (o) {
              var detailHref = '/opportunity-detail.html?id=' + encodeURIComponent(o.id);
              return (
                '<div class="p-4 hover:bg-slate-50 transition space-y-2">' +
                  '<div class="flex items-start justify-between gap-2">' +
                    '<a href="' + detailHref + '" class="text-xs font-bold text-slate-900 hover:text-blue-600 line-clamp-2">' + esc(o.title) + '</a>' +
                    (o.isUrgent ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold shrink-0">Urgent</span>' : '') +
                  '</div>' +
                  '<div class="text-[11px] text-slate-500 flex items-center justify-between gap-2">' +
                    '<span>' + esc(o.city + ', ' + o.country) + '</span>' +
                    (o.distance !== null ? '<span class="font-semibold text-blue-700">' + esc(Data.formatDualDistance(o.distance)) + '</span>' : '') +
                  '</div>' +
                  '<div class="flex items-center gap-2 pt-1">' +
                    '<button type="button" data-focus-pin="' + esc(o.id) + '" class="text-[11px] font-bold text-slate-600 hover:text-blue-700">Focus Pin</button>' +
                    '<span class="text-slate-300">•</span>' +
                    '<a href="' + detailHref + '" class="text-[11px] font-bold text-blue-600 hover:underline">View</a>' +
                    '<span class="text-slate-300">•</span>' +
                    '<button type="button" data-apply-opp="' + esc(o.id) + '" class="text-[11px] font-bold text-emerald-700 hover:underline">Apply</button>' +
                  '</div>' +
                '</div>'
              );
            })
            .join('');
        }
      }

      if (mapInstance && markersLayer && global.L) {
        markersLayer.clearLayers();
        list.slice(0, 65).forEach(function (o) {
          var color = o.isUrgent ? '#d97706' : '#059669';
          var marker = global.L.circleMarker([o.lat, o.lng], {
            radius: 7,
            fillColor: color,
            color: '#ffffff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.92
          });
          var popupHtml =
            '<div style="min-width:190px;font-family:Inter,sans-serif">' +
              '<div style="font-weight:700;font-size:12px;color:#0f172a;margin-bottom:4px">' + esc(o.title) + '</div>' +
              '<div style="font-size:11px;color:#475569;margin-bottom:6px">' + esc(o.organization) + ' • ' + esc(o.city) + '</div>' +
              '<a href="/opportunity-detail.html?id=' + encodeURIComponent(o.id) + '" style="font-size:11px;font-weight:700;color:#2563eb;text-decoration:underline">View Details</a>' +
            '</div>';
          marker.bindPopup(popupHtml);
          marker._oppId = o.id;
          marker.addTo(markersLayer);
        });
      }
    }

    loadLeaflet()
      .then(function (L) {
        var canvas = document.getElementById('gb-leaflet-canvas');
        if (!canvas) return;
        mapInstance = L.map(canvas, { scrollWheelZoom: false }).setView([38.0, 15.0], 3);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 18
        }).addTo(mapInstance);
        markersLayer = L.layerGroup().addTo(mapInstance);
        renderPinsAndList();
      })
      .catch(function () {
        var canvas = document.getElementById('gb-leaflet-canvas');
        if (canvas) {
          canvas.innerHTML = '<div class="h-full flex items-center justify-center p-6 text-xs text-slate-500">Map tiles unavailable offline — use the searchable list on the right.</div>';
        }
        renderPinsAndList();
      });

    // Events
    var searchInput = document.getElementById('gb-map-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchText = searchInput.value;
        renderPinsAndList();
      });
    }

    var radiusSelect = document.getElementById('gb-map-radius');
    if (radiusSelect) {
      radiusSelect.addEventListener('change', function () {
        state.selectedRadius = Number(radiusSelect.value) || 0;
        renderPinsAndList();
      });
    }

    root.querySelectorAll('[data-map-city]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var city = btn.getAttribute('data-map-city');
        var coords = Data.getCityCoordinates(city);
        state.referencePoint = coords;
        state.locationLabel = city;
        if (state.selectedRadius === 0) {
          state.selectedRadius = 100;
          if (radiusSelect) radiusSelect.value = '100';
        }
        var st = document.getElementById('gb-map-status');
        if (st) {
          st.textContent = 'Centered near ' + city;
          st.classList.remove('hidden');
        }
        if (mapInstance) mapInstance.setView([coords.lat, coords.lng], 9);
        renderPinsAndList();
      });
    });

    var worldBtn = document.getElementById('gb-map-world');
    if (worldBtn) {
      worldBtn.addEventListener('click', function () {
        state.referencePoint = null;
        state.selectedRadius = 0;
        state.searchText = '';
        if (searchInput) searchInput.value = '';
        if (radiusSelect) radiusSelect.value = '0';
        var st = document.getElementById('gb-map-status');
        if (st) st.classList.add('hidden');
        if (mapInstance) mapInstance.setView([38.0, 15.0], 3);
        renderPinsAndList();
      });
    }

    var locateBtn = document.getElementById('gb-map-locate');
    if (locateBtn) {
      locateBtn.addEventListener('click', function () {
        var st = document.getElementById('gb-map-status');
        if (!navigator.geolocation) {
          if (st) { st.textContent = 'Browser geolocation unavailable.'; st.classList.remove('hidden'); }
          return;
        }
        if (st) { st.textContent = 'Detecting your GPS location...'; st.classList.remove('hidden'); }
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            state.referencePoint = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            if (state.selectedRadius === 0) {
              state.selectedRadius = 100;
              if (radiusSelect) radiusSelect.value = '100';
            }
            if (st) st.textContent = 'Centered on your GPS location.';
            if (mapInstance) mapInstance.setView([pos.coords.latitude, pos.coords.longitude], 10);
            renderPinsAndList();
          },
          function () {
            if (st) { st.textContent = 'Location permission declined — select a city pill above.'; st.classList.remove('hidden'); }
          },
          { timeout: 6000 }
        );
      });
    }

    root.addEventListener('click', function (ev) {
      var focusBtn = ev.target && ev.target.closest('[data-focus-pin]');
      if (focusBtn && mapInstance && markersLayer) {
        var targetId = focusBtn.getAttribute('data-focus-pin');
        markersLayer.eachLayer(function (layer) {
          if (layer._oppId === targetId) {
            mapInstance.setView(layer.getLatLng(), 11);
            layer.openPopup();
          }
        });
      }
    });

    window.addEventListener('giveback:opportunities-changed', renderPinsAndList);
  }

  global.GiveBackMap = { mount: mountMap };
})(window);
