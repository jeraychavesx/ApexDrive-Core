/**
 * APEXDRIVE MOBILE - MAIN APPLICATION CONTROLLER
 */

import { CockpitModule } from './cockpit.js';
import { GhostModule } from './ghost-sectors.js';
import { TournamentsModule } from './tournaments.js';
import { PassportModule } from './passport.js';
import { AiCoachModule } from './ai-coach.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize sub-modules
  CockpitModule.init();
  GhostModule.init();
  TournamentsModule.init();
  PassportModule.init();
  AiCoachModule.init();

  // Navigation tab switcher
  const navTabs = document.querySelectorAll('.nav-tab-btn');
  const tabViews = document.querySelectorAll('.tab-view');

  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetViewId = tab.getAttribute('data-tab');

      // Update active nav button
      navTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Switch view
      tabViews.forEach(view => {
        if (view.id === targetViewId) {
          view.classList.add('active');
        } else {
          view.classList.remove('active');
        }
      });
    });
  });

  // Toggle phone frame / desktop fullscreen
  const toggleFrameBtn = document.getElementById('btnToggleFrame');
  const wrapper = document.querySelector('.desktop-wrapper');

  if (toggleFrameBtn && wrapper) {
    toggleFrameBtn.addEventListener('click', () => {
      wrapper.classList.toggle('fullscreen-mode');
      const isFullscreen = wrapper.classList.contains('fullscreen-mode');
      toggleFrameBtn.innerHTML = isFullscreen
        ? '<i class="fa-solid fa-mobile-screen"></i> MODO TELÉFONO'
        : '<i class="fa-solid fa-desktop"></i> PANTALLA COMPLETA';
    });
  }
});
