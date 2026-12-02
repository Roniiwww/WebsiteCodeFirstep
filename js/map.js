// Interactive Volunteer Places Explorer backed by Google Maps (JS API + Embed fallback)
(function (global) {
  'use strict';

  var Data = global.GiveBackData;
  var Store = global.GiveBackStore;
  var Icons = global.GiveBackIcons;
  var esc = Store.escHtml;

  var DEFAULT_CENTER = { lat: 42.6629, lng: 21.1655 };
  var gmapsPromise = null;
  var authFailed = false;
  var authFailListeners = [];

  global.gm_authFailure = function () {
    authFailed = true;
    authFailListeners.forEach(function (fn) {
      try { fn(); } catch (_) {}
    });
  };

  function buildPinSvgUrl(fillHex, strokeHex, scale) {
    var s = scale || 1;
    var w = Math.round(30 * s);
    var h = Math.round(38 * s);
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 30 38">' +
      '<path d="M15 2C8.4 2 3 7.4 3 14c0 9.1 12 22 12 22s12-12.9 12-22C27 7.4 21.6 2 15 2z" fill="' + fillHex + '" stroke="' + strokeHex + '" stroke-width="2"/>' +
      '<circle cx="15" cy="14" r="5" fill="#ffffff"/>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function fetchGoogleMapsKey() {
    return fetch('/api/config', { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : {}; })
      .then(function (data) {
        var key = String((data && data.googleMapsApiKey) || '').trim();
        if (key) return key;
        try { return String(localStorage.getItem('giveback_gmaps_key') || '').trim(); } catch (_) { return ''; }
      })
      .catch(function () {
        try { return String(localStorage.getItem('giveback_gmaps_key') || '').trim(); } catch (_) { return ''; }
      });
  }

  function loadGoogleMaps(apiKey) {
    if (global.google && global.google.maps && global.google.maps.Map) {
      return Promise.resolve(global.google.maps);
    }
    if (gmapsPromise) return gmapsPromise;

    gmapsPromise = new Promise(function (resolve, reject) {
      if (!apiKey) {
        reject(new Error('Missing Google Maps API key'));
        return;
      }
      var existing = document.querySelector('script[data-gb-gmaps]');
      if (existing) {
        existing.addEventListener('load', function () {
          if (global.google && global.google.maps) resolve(global.google.maps);
          else reject(new Error('Google Maps failed to initialize'));
        });
        existing.addEventListener('error', function () {
          reject(new Error('Google Maps script failed to load'));
        });
        return;
      }

      var script = document.createElement('script');
      script.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(apiKey) + '&v=weekly';
      script.async = true;
      script.defer = true;
      script.setAttribute('data-gb-gmaps', '1');
      script.onload = function () {
        if (global.google && global.google.maps && !authFailed) {
          resolve(global.google.maps);
        } else {
          reject(new Error('Google Maps unavailable'));
        }
      };
      script.onerror = function () {
        reject(new Error('Failed to load Google Maps API'));
      };
      document.head.appendChild(script);
    });

    return gmapsPromise;
  }

  function buildEmbedUrl(lat, lng, zoom, label) {
    var q = label && label !== 'Worldwide'
      ? label + ' (' + lat.toFixed(4) + ',' + lng.toFixed(4) + ')'
      : lat.toFixed(4) + ',' + lng.toFixed(4);
    return 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=' + (zoom || 4) + '&output=embed';
  }

  function mountMap(containerId, options) {
    var root = document.getElementById(containerId);
    if (!root) return;

    var opts = options || {};
    var state = {
      searchText: '',
      selectedRadius: 0,
      referencePoint: null,
      gpsPoint: null,
      locationLabel: opts.initialCity || 'Worldwide',
      selectedOppId: null,
      embedCenter: DEFAULT_CENTER,
      embedZoom: 4,
      embedLabel: 'Europe',
      usingEmbedFallback: false
    };

    var mapInstance = null;
    var gmaps = null;
    var infoWindow = null;
    var oppMarkers = [];
    var gpsMarker = null;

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
                '<span>Interactive Global Volunteer Explorer • Powered by Google Maps</span>' +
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
            '<div id="gb-gmap-canvas" class="w-full h-full"></div>' +
          '</div>' +
          '<div id="gb-map-list" class="lg:col-span-4 h-[420px] sm:h-[480px] overflow-y-auto divide-y divide-slate-100 bg-white border-t lg:border-t-0 lg:border-l border-slate-200"></div>' +
        '</div>' +
      '</div>';

    var canvasEl = document.getElementById('gb-gmap-canvas');
    var searchInput = document.getElementById('gb-map-search');
    var radiusSelect = document.getElementById('gb-map-radius');
    var statusEl = document.getElementById('gb-map-status');

    function setStatus(msg) {
      if (!statusEl) return;
      if (!msg) {
        statusEl.classList.add('hidden');
        statusEl.textContent = '';
      } else {
        statusEl.textContent = msg;
        statusEl.classList.remove('hidden');
      }
    }

    function getFilteredList() {
      var list = typeof opts.getOpportunities === 'function'
        ? opts.getOpportunities()
        : (Array.isArray(opts.opportunities) ? opts.opportunities : Store.getOpportunities());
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
              (o.country || '').toLowerCase().indexOf(q) !== -1 ||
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

    function renderEmbedFallback() {
      if (!canvasEl) return;
      state.usingEmbedFallback = true;
      var src = buildEmbedUrl(state.embedCenter.lat, state.embedCenter.lng, state.embedZoom, state.embedLabel);
      canvasEl.innerHTML =
        '<div class="relative w-full h-full">' +
          '<iframe title="GiveBack Google Maps Explorer" src="' + esc(src) + '" class="w-full h-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' +
        '</div>';
    }

    function focusLocationOnMap(lat, lng, zoom, label, opp) {
      state.embedCenter = { lat: lat, lng: lng };
      state.embedZoom = zoom || 11;
      state.embedLabel = label || '';
      if (mapInstance && gmaps && !state.usingEmbedFallback) {
        mapInstance.panTo({ lat: lat, lng: lng });
        mapInstance.setZoom(zoom || 11);
        if (opp) {
          var found = oppMarkers.find(function (m) { return m._oppId === opp.id; });
          if (found && infoWindow) {
            infoWindow.setContent(buildInfoHtml(opp));
            infoWindow.open(mapInstance, found);
          }
        }
      } else {
        renderEmbedFallback();
      }
    }

    function buildInfoHtml(o) {
      var detailHref = '/opportunity-detail.html?id=' + encodeURIComponent(o.id);
      var mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(o.lat + ',' + o.lng);
      return (
        '<div style="min-width:210px;max-width:260px;font-family:Inter,system-ui,sans-serif;padding:2px;">' +
          '<div style="font-weight:800;font-size:13px;color:#0f172a;margin-bottom:4px;">' + esc(o.title) + '</div>' +
          '<div style="font-size:11px;color:#475569;margin-bottom:8px;">' + esc(o.organization) + ' &bull; ' + esc(o.city + (o.country ? ', ' + o.country : '')) + '</div>' +
          '<div style="display:flex;gap:10px;align-items:center;">' +
            '<a href="' + detailHref + '" style="font-size:11px;font-weight:700;color:#2563eb;text-decoration:underline;">View Details</a>' +
            '<a href="' + mapsUrl + '" target="_blank" rel="noopener noreferrer" style="font-size:11px;font-weight:700;color:#059669;text-decoration:underline;">Google Maps</a>' +
          '</div>' +
        '</div>'
      );
    }

    function syncGoogleMarkers(list) {
      if (!mapInstance || !gmaps || state.usingEmbedFallback) return;

      oppMarkers.forEach(function (m) { m.setMap(null); });
      oppMarkers = [];

      var urgentIcon = { url: buildPinSvgUrl('#d97706', '#ffffff', 1), scaledSize: new gmaps.Size(28, 36) };
      var normalIcon = { url: buildPinSvgUrl('#059669', '#ffffff', 1), scaledSize: new gmaps.Size(28, 36) };
      var selectedIcon = { url: buildPinSvgUrl('#2563eb', '#ffffff', 1.15), scaledSize: new gmaps.Size(34, 42) };

      list.slice(0, 65).forEach(function (o) {
        var icon = (state.selectedOppId === o.id) ? selectedIcon : (o.isUrgent ? urgentIcon : normalIcon);
        var marker = new gmaps.Marker({
          position: { lat: o.lat, lng: o.lng },
          map: mapInstance,
          title: o.title,
          icon: icon
        });
        marker._oppId = o.id;
        marker.addListener('click', function () {
          state.selectedOppId = o.id;
          if (infoWindow) {
            infoWindow.setContent(buildInfoHtml(o));
            infoWindow.open(mapInstance, marker);
          }
          renderPinsAndList();
        });
        oppMarkers.push(marker);
      });

      if (gpsMarker) {
        gpsMarker.setMap(null);
        gpsMarker = null;
      }
      if (state.gpsPoint) {
        gpsMarker = new gmaps.Marker({
          position: state.gpsPoint,
          map: mapInstance,
          title: 'Your GPS Location',
          icon: {
            path: gmaps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#2563eb',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 3
          }
        });
      }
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
              var mapsUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(o.lat + ',' + o.lng);
              var isSel = state.selectedOppId === o.id;
              return (
                '<div class="gb-map-item space-y-2.5 ' + (isSel ? 'gb-map-item--selected' : '') + '">' +
                  '<div class="flex items-start justify-between gap-2">' +
                    '<a href="' + detailHref + '" class="text-xs font-bold text-slate-900 hover:text-blue-600 line-clamp-2 leading-snug">' + esc(o.title) + '</a>' +
                    (o.isUrgent ? '<span class="px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-[10px] font-bold shrink-0">Urgent</span>' : '') +
                  '</div>' +
                  '<div class="text-[11px] text-slate-500 flex items-center justify-between gap-2">' +
                    '<span class="inline-flex items-center gap-1 truncate">' + Icons.icon('map-pin', 'w-3 h-3 text-emerald-600 shrink-0') + '<span class="truncate">' + esc(o.city + (o.country ? ', ' + o.country : '')) + '</span></span>' +
                    (o.distance !== null ? '<span class="px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-[10px] shrink-0">' + esc(Data.formatDualDistance(o.distance)) + '</span>' : '') +
                  '</div>' +
                  '<div class="gb-map-actions-grid">' +
                    '<button type="button" data-apply-opp="' + esc(o.id) + '" class="gb-map-btn gb-map-btn--apply">' + Icons.icon('heart-handshake', 'w-3.5 h-3.5 shrink-0') + '<span>Apply Now</span></button>' +
                    '<a href="' + detailHref + '" class="gb-map-btn gb-map-btn--view"><span>View Details</span>' + Icons.icon('arrow-right', 'w-3.5 h-3.5 shrink-0') + '</a>' +
                    '<button type="button" data-focus-pin="' + esc(o.id) + '" class="gb-map-btn gb-map-btn--focus' + (isSel ? ' gb-map-btn--focus-active' : '') + '">' + Icons.icon('map-pin', 'w-3 h-3 shrink-0') + '<span>Focus Pin</span></button>' +
                    '<a href="' + mapsUrl + '" target="_blank" rel="noopener noreferrer" class="gb-map-btn gb-map-btn--gmaps"><span>Google Maps</span>' + Icons.icon('external-link', 'w-3 h-3 shrink-0') + '</a>' +
                  '</div>' +
                '</div>'
              );
            })
            .join('');
        }
      }

      syncGoogleMarkers(list);
    }

    authFailListeners.push(function () {
      mapInstance = null;
      renderEmbedFallback();
    });

    renderPinsAndList();

    fetchGoogleMapsKey()
      .then(function (key) { return loadGoogleMaps(key); })
      .then(function (maps) {
        if (!canvasEl || authFailed) {
          renderEmbedFallback();
          return;
        }
        gmaps = maps;
        state.usingEmbedFallback = false;
        mapInstance = new maps.Map(canvasEl, {
          center: DEFAULT_CENTER,
          zoom: 4,
          mapTypeControl: true,
          streetViewControl: false,
          fullscreenControl: true,
          gestureHandling: 'cooperative'
        });
        infoWindow = new maps.InfoWindow();
        renderPinsAndList();
      })
      .catch(function () {
        renderEmbedFallback();
      });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchText = searchInput.value;
        renderPinsAndList();
      });
    }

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
        setStatus('Centered on Google Maps near ' + city);
        focusLocationOnMap(coords.lat, coords.lng, 10, city, null);
        renderPinsAndList();
      });
    });

    var worldBtn = document.getElementById('gb-map-world');
    if (worldBtn) {
      worldBtn.addEventListener('click', function () {
        state.referencePoint = null;
        state.gpsPoint = null;
        state.selectedRadius = 0;
        state.selectedOppId = null;
        state.searchText = '';
        if (searchInput) searchInput.value = '';
        if (radiusSelect) radiusSelect.value = '0';
        setStatus('');
        focusLocationOnMap(DEFAULT_CENTER.lat, DEFAULT_CENTER.lng, 4, 'Europe', null);
        renderPinsAndList();
      });
    }

    var locateBtn = document.getElementById('gb-map-locate');
    if (locateBtn) {
      locateBtn.addEventListener('click', function () {
        if (!navigator.geolocation) {
          setStatus('Browser geolocation unavailable — select a city pill above.');
          return;
        }
        setStatus('Detecting your GPS location...');
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            var coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            state.referencePoint = coords;
            state.gpsPoint = coords;
            if (state.selectedRadius === 0) {
              state.selectedRadius = 100;
              if (radiusSelect) radiusSelect.value = '100';
            }
            setStatus('Centered on your GPS location in Google Maps.');
            focusLocationOnMap(coords.lat, coords.lng, 12, '', null);
            renderPinsAndList();
          },
          function () {
            setStatus('Location permission declined — select a city pill above.');
          },
          { timeout: 6000 }
        );
      });
    }

    root.addEventListener('click', function (ev) {
      var focusBtn = ev.target && ev.target.closest('[data-focus-pin]');
      if (!focusBtn) return;
      var targetId = focusBtn.getAttribute('data-focus-pin');
      var opp = getFilteredList().find(function (o) { return o.id === targetId; });
      if (!opp) return;
      state.selectedOppId = opp.id;
      setStatus('Focused on ' + opp.city + (opp.country ? ', ' + opp.country : ''));
      focusLocationOnMap(opp.lat, opp.lng, 12, opp.city + (opp.country ? ', ' + opp.country : ''), opp);
      renderPinsAndList();
    });

    window.addEventListener('giveback:opportunities-changed', renderPinsAndList);
  }

  global.GiveBackMap = { mount: mountMap };
})(window);
