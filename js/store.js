// Unified localStorage state for Auth, Opportunities, Applications, Saved, and Gift Card Redemptions
(function (global) {
  'use strict';

  var Data = global.GiveBackData;

  var ACTIVE_SESSION_KEY = 'giveback_active_user_v1';
  var USERS_DB_KEY = 'giveback_users_db_v1';
  var LEGACY_SESSION_KEY = 'kindredpulse_active_user_v1';
  var LEGACY_USERS_DB_KEY = 'kindredpulse_users_db_v1';

  var OPPS_KEY = 'giveback_opportunities_v2';
  var DELETED_OPPS_KEY = 'giveback_deleted_opps_v1';
  var APPS_KEY = 'giveback_applications_v1';
  var SAVED_KEY = 'giveback_saved_v1';
  var REDEMPTIONS_KEY = 'giveback_redemptions_v1';

  var CREDITS_PER_HOUR = 10;
  var CREDITS_PER_EURO = 10;
  var DEFAULT_TARGET_HOURS = 5;
  var USER_POST_ID_PATTERN = /^opp-\d{10,}$/;
  var REMOVED_TEST_TITLES = { '123123123': true };

  function isRemovedTestTitle(title) {
    return Boolean(REMOVED_TEST_TITLES[String(title || '').trim()]);
  }

  function safeParse(raw, fallback) {
    if (!raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }

  function emit(name, detail) {
    window.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
  }

  function calculateEarnedCredits(loggedHours, targetHours) {
    if (loggedHours <= 0 || targetHours <= 0 || loggedHours < targetHours) return 0;
    return Math.round(loggedHours * CREDITS_PER_HOUR);
  }

  // --- Users & Auth ---
  function getRegisteredUsers() {
    return safeParse(
      localStorage.getItem(USERS_DB_KEY) || localStorage.getItem(LEGACY_USERS_DB_KEY),
      []
    );
  }

  function saveRegisteredUsers(users) {
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
  }

  function getUser() {
    var parsed = safeParse(
      localStorage.getItem(ACTIVE_SESSION_KEY) || localStorage.getItem(LEGACY_SESSION_KEY),
      null
    );
    if (!parsed) return null;
    if (
      !parsed.location ||
      parsed.location === 'United States' ||
      parsed.location === 'Local Community' ||
      String(parsed.location).indexOf('United States') !== -1
    ) {
      parsed.location = 'Karposh, Skopje, North Macedonia';
    }
    if (typeof parsed.credits !== 'number') parsed.credits = 0;
    if (typeof parsed.hoursLogged !== 'number') parsed.hoursLogged = 0;
    return parsed;
  }

  function setActiveUser(user) {
    if (user) {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    }
    emit('giveback:auth-changed', { user: user });
  }

  function updateUser(updates) {
    var current = getUser();
    if (!current) return null;
    var next = Object.assign({}, current, updates);
    setActiveUser(next);
    var users = getRegisteredUsers().map(function (u) {
      return u.id === next.id ? next : u;
    });
    saveRegisteredUsers(users);
    return next;
  }

  function adjustUserProgress(userId, hoursDelta, creditsDelta) {
    if (!hoursDelta && !creditsDelta) return;
    var current = getUser();
    if (current && current.id === userId) {
      var nextHours = Math.max(0, Math.round(((current.hoursLogged || 0) + hoursDelta) * 10) / 10);
      var nextCredits = Math.max(0, (current.credits || 0) + creditsDelta);
      setActiveUser(Object.assign({}, current, { hoursLogged: nextHours, credits: nextCredits }));
    }
    var users = getRegisteredUsers().map(function (u) {
      if (u.id !== userId) return u;
      return Object.assign({}, u, {
        hoursLogged: Math.max(0, Math.round(((u.hoursLogged || 0) + hoursDelta) * 10) / 10),
        credits: Math.max(0, (u.credits || 0) + creditsDelta)
      });
    });
    saveRegisteredUsers(users);
  }

  function spendCredits(creditCost) {
    var current = getUser();
    if (!current || creditCost <= 0) return;
    adjustUserProgress(current.id, 0, -creditCost);
  }

  async function registerWithEmail(data) {
    var cleanEmail = String(data.email || '').trim().toLowerCase();
    var cleanName = String(data.name || '').trim();
    if (!cleanEmail || !cleanName) {
      throw new Error('Please provide both your name and email.');
    }
    if (!data.password || data.password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }

    var existing = getRegisteredUsers();
    if (existing.some(function (u) { return u.email.toLowerCase() === cleanEmail; })) {
      throw new Error('An account with this email already exists. Please sign in instead.');
    }

    var skills =
      Array.isArray(data.skills) && data.skills.length > 0
        ? data.skills
        : ['Volunteer', 'Community Organizer'];

    var newUser = {
      id: 'usr-' + Date.now(),
      name: cleanName,
      email: cleanEmail,
      password: data.password,
      avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(cleanName),
      role: 'both',
      organizationName: data.organizationName ? String(data.organizationName).trim() : undefined,
      location: (data.location && String(data.location).trim()) || 'Karposh, Skopje, North Macedonia',
      phone: data.phone ? String(data.phone).trim() : undefined,
      bio: 'Active community member empowered to volunteer and post community needs.',
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      badges: ['Verified Community Member'],
      hoursLogged: 0,
      credits: 0,
      skills: skills
    };

    saveRegisteredUsers(existing.concat([newUser]));
    setActiveUser(newUser);
    return newUser;
  }

  async function loginWithEmail(email, password) {
    var cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) throw new Error('Please enter your email address.');
    var found = getRegisteredUsers().find(function (u) {
      return u.email.toLowerCase() === cleanEmail;
    });
    if (!found) {
      throw new Error('No account found with this email. Please click "Sign Up" to create an account.');
    }
    if (found.password && (!password || found.password !== password)) {
      throw new Error('Incorrect password. Please verify your credentials and try again.');
    }
    var normalized = Object.assign({}, found, {
      hoursLogged: found.hoursLogged || 0,
      credits: found.credits || 0
    });
    setActiveUser(normalized);
    return normalized;
  }

  async function sendPasswordResetCode(email, credentials) {
    var cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || cleanEmail.indexOf('@') === -1) {
      throw new Error('Please enter a valid email address.');
    }
    var found = getRegisteredUsers().find(function (u) {
      return u.email.toLowerCase() === cleanEmail;
    });
    if (!found) {
      throw new Error('No GiveBack account found with this email. Please verify your address or create an account.');
    }
    var code = String(Math.floor(100000 + Math.random() * 900000));
    localStorage.setItem(
      'giveback_reset_' + cleanEmail,
      JSON.stringify({ email: cleanEmail, code: code, expiresAt: Date.now() + 15 * 60 * 1000 })
    );
    var savedUser = (credentials && credentials.smtpUser) || localStorage.getItem('giveback_smtp_user') || '';
    var savedPass = (credentials && credentials.smtpPass) || localStorage.getItem('giveback_smtp_pass') || '';

    var response = await fetch('/api/send-code', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: cleanEmail,
        code: code,
        smtpUser: savedUser,
        smtpPass: savedPass
      })
    });

    var rawText = await response.text();
    var data = safeParse(rawText, null);
    if (!data) {
      throw new Error('Email service endpoint is unavailable on this server.');
    }
    if (!response.ok || !data.success) {
      if (data.needsConfig) {
        return { code: code, email: cleanEmail, emailSent: false, needsConfig: true, message: data.error };
      }
      throw new Error(data.error || 'Failed to dispatch verification email');
    }
    return { code: code, email: cleanEmail, emailSent: true, message: data.message };
  }

  async function verifyAndResetPassword(email, code, newPassword) {
    var cleanEmail = String(email || '').trim().toLowerCase();
    var cleanCode = String(code || '').trim();
    if (!newPassword || newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }
    var entry = safeParse(localStorage.getItem('giveback_reset_' + cleanEmail), null);
    if (!entry) throw new Error('No verification code requested for this email.');
    if (Date.now() > entry.expiresAt) throw new Error('Verification code has expired. Please request a new code.');
    if (entry.code !== cleanCode) throw new Error('Invalid 6-digit verification code.');

    var users = getRegisteredUsers();
    var updated = users.map(function (u) {
      return u.email.toLowerCase() === cleanEmail ? Object.assign({}, u, { password: newPassword }) : u;
    });
    saveRegisteredUsers(updated);
    localStorage.removeItem('giveback_reset_' + cleanEmail);
    var targetUser = updated.find(function (u) { return u.email.toLowerCase() === cleanEmail; });
    if (targetUser) setActiveUser(targetUser);
  }

  function logout() {
    setActiveUser(null);
  }

  // --- Opportunities, Applications, Saved & Deleted ---
  function readDeletedIds() {
    return safeParse(localStorage.getItem(DELETED_OPPS_KEY), []);
  }

  function getOpportunities() {
    var deletedIds = readDeletedIds();
    var deletedSet = new Set(deletedIds);
    var initial = Data.INITIAL_OPPORTUNITIES || [];
    var activeInitial = initial.filter(function (io) { return !deletedSet.has(io.id); });
    var initialIds = new Set(initial.map(function (io) { return io.id; }));

    var savedV2 = safeParse(localStorage.getItem(OPPS_KEY), null);
    if (Array.isArray(savedV2)) {
      var savedById = new Map(savedV2.map(function (p) { return [p.id, p]; }));
      var userCreated = savedV2.filter(function (p) {
        return (
          !initialIds.has(p.id) &&
          USER_POST_ID_PATTERN.test(p.id) &&
          !deletedSet.has(p.id) &&
          !isRemovedTestTitle(p.title)
        );
      });
      var mergedInitial = activeInitial.map(function (io) {
        var saved = savedById.get(io.id);
        return saved
          ? Object.assign({}, io, {
              spotsFilled: saved.spotsFilled,
              targetHours: saved.targetHours != null ? saved.targetHours : io.targetHours
            })
          : io;
      });
      return userCreated.concat(mergedInitial);
    }

    return activeInitial;
  }

  function saveOpportunities(list) {
    localStorage.setItem(OPPS_KEY, JSON.stringify(list));
    emit('giveback:opportunities-changed');
  }

  function getApplications() {
    var apps = safeParse(localStorage.getItem(APPS_KEY), []);
    return apps.filter(function (a) { return !isRemovedTestTitle(a.opportunityTitle); });
  }

  function saveApplications(list) {
    localStorage.setItem(APPS_KEY, JSON.stringify(list));
    emit('giveback:applications-changed');
  }

  function getSavedIds() {
    return safeParse(localStorage.getItem(SAVED_KEY), []);
  }

  function toggleSaveOpportunity(oppId) {
    var saved = getSavedIds();
    var next = saved.indexOf(oppId) !== -1
      ? saved.filter(function (id) { return id !== oppId; })
      : saved.concat([oppId]);
    localStorage.setItem(SAVED_KEY, JSON.stringify(next));
    emit('giveback:saved-changed');
    return next;
  }

  function addOpportunity(data) {
    var coords = Data.getCityCoordinates(data.city);
    var newOpp = Object.assign({}, data, {
      lat: data.lat || coords.lat,
      lng: data.lng || coords.lng,
      targetHours: Math.max(0.5, Number(data.targetHours) || DEFAULT_TARGET_HOURS),
      id: 'opp-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      spotsFilled: 0,
      status: 'open'
    });
    var list = [newOpp].concat(getOpportunities());
    saveOpportunities(list);
    return newOpp;
  }

  async function applyForOpportunity(opp, coverNote, phone, availableDays, skills) {
    var user = getUser();
    if (!user) throw new Error('Must be logged in to apply');

    var newApp = {
      id: 'app-' + Date.now(),
      opportunityId: opp.id,
      opportunityTitle: opp.title,
      opportunityLocation: opp.locationType === 'remote' ? 'Remote' : opp.city + ', ' + opp.state,
      organizationName: opp.organization,
      applicantId: user.id,
      applicantName: user.name,
      applicantEmail: user.email,
      applicantPhone: phone || user.phone || 'N/A',
      applicantAvatar: user.avatar,
      coverNote: coverNote,
      availableDays: availableDays,
      skillsOffered: skills,
      status: 'pending',
      appliedAt: new Date().toISOString(),
      loggedHours: 0,
      creditsAwarded: 0
    };

    saveApplications([newApp].concat(getApplications()));
    var nextOpps = getOpportunities().map(function (item) {
      return item.id === opp.id
        ? Object.assign({}, item, { spotsFilled: Math.min(item.spotsNeeded, item.spotsFilled + 1) })
        : item;
    });
    saveOpportunities(nextOpps);
    return newApp;
  }

  function updateApplicationStatus(applicationId, status) {
    var apps = getApplications().map(function (app) {
      return app.id === applicationId ? Object.assign({}, app, { status: status }) : app;
    });
    saveApplications(apps);
  }

  function setVolunteerHours(applicationId, nextHoursRaw) {
    var apps = getApplications();
    var targetApp = apps.find(function (a) { return a.id === applicationId; });
    if (!targetApp) return;

    var nextHours = Math.max(0, Math.round(nextHoursRaw * 10) / 10);
    var parentOpp = getOpportunities().find(function (o) { return o.id === targetApp.opportunityId; });
    var targetHours = (parentOpp && parentOpp.targetHours != null) ? parentOpp.targetHours : DEFAULT_TARGET_HOURS;

    var prevHours = targetApp.loggedHours || 0;
    var prevCredits = targetApp.creditsAwarded || 0;
    var nextCredits = calculateEarnedCredits(nextHours, targetHours);

    var nextApps = apps.map(function (app) {
      return app.id === applicationId
        ? Object.assign({}, app, { loggedHours: nextHours, creditsAwarded: nextCredits })
        : app;
    });
    saveApplications(nextApps);
    adjustUserProgress(targetApp.applicantId, Math.round((nextHours - prevHours) * 10) / 10, nextCredits - prevCredits);
  }

  function updateOpportunityTargetHours(opportunityId, nextTargetRaw) {
    var nextTarget = Math.max(0.5, Math.round(nextTargetRaw * 10) / 10);
    var nextOpps = getOpportunities().map(function (opp) {
      return opp.id === opportunityId ? Object.assign({}, opp, { targetHours: nextTarget }) : opp;
    });
    saveOpportunities(nextOpps);

    var deltas = [];
    var nextApps = getApplications().map(function (app) {
      if (app.opportunityId !== opportunityId) return app;
      var logged = app.loggedHours || 0;
      var prevCredits = app.creditsAwarded || 0;
      var nextCredits = calculateEarnedCredits(logged, nextTarget);
      if (nextCredits !== prevCredits) {
        deltas.push({ userId: app.applicantId, creditsDelta: nextCredits - prevCredits });
      }
      return Object.assign({}, app, { creditsAwarded: nextCredits });
    });
    saveApplications(nextApps);
    deltas.forEach(function (d) { adjustUserProgress(d.userId, 0, d.creditsDelta); });
  }

  function deleteOpportunity(opportunityId) {
    var deleted = readDeletedIds();
    if (deleted.indexOf(opportunityId) === -1) {
      localStorage.setItem(DELETED_OPPS_KEY, JSON.stringify(deleted.concat([opportunityId])));
    }
    saveOpportunities(getOpportunities().filter(function (o) { return o.id !== opportunityId; }));
    saveApplications(getApplications().filter(function (a) { return a.opportunityId !== opportunityId; }));
    var saved = getSavedIds().filter(function (id) { return id !== opportunityId; });
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    emit('giveback:saved-changed');
  }

  function getOpportunityById(id) {
    return getOpportunities().find(function (o) { return o.id === id; });
  }

  function getRedemptions() {
    return safeParse(localStorage.getItem(REDEMPTIONS_KEY), []);
  }

  function saveRedemptions(list) {
    localStorage.setItem(REDEMPTIONS_KEY, JSON.stringify(list));
    emit('giveback:redemptions-changed');
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  global.GiveBackStore = {
    CREDITS_PER_HOUR: CREDITS_PER_HOUR,
    CREDITS_PER_EURO: CREDITS_PER_EURO,
    DEFAULT_TARGET_HOURS: DEFAULT_TARGET_HOURS,
    calculateEarnedCredits: calculateEarnedCredits,
    getUser: getUser,
    isAuthenticated: function () { return Boolean(getUser()); },
    registerWithEmail: registerWithEmail,
    loginWithEmail: loginWithEmail,
    sendPasswordResetCode: sendPasswordResetCode,
    verifyAndResetPassword: verifyAndResetPassword,
    logout: logout,
    updateUser: updateUser,
    adjustUserProgress: adjustUserProgress,
    spendCredits: spendCredits,
    getOpportunities: getOpportunities,
    getOpportunityById: getOpportunityById,
    addOpportunity: addOpportunity,
    deleteOpportunity: deleteOpportunity,
    getApplications: getApplications,
    applyForOpportunity: applyForOpportunity,
    updateApplicationStatus: updateApplicationStatus,
    setVolunteerHours: setVolunteerHours,
    updateOpportunityTargetHours: updateOpportunityTargetHours,
    getSavedIds: getSavedIds,
    toggleSaveOpportunity: toggleSaveOpportunity,
    getRedemptions: getRedemptions,
    saveRedemptions: saveRedemptions,
    escHtml: escHtml
  };
})(window);
