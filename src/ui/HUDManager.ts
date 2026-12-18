import * as THREE from 'three';
import { CityBuilder } from '../world/CityBuilder';
import { MissionSystem } from '../systems/MissionSystem';

export interface SelfPizzaMenuItem {
  id: 'slice' | 'medium' | 'super';
  name: string;
  price: number;
  fullnessGain: number;
  desc: string;
}

export const SELF_PIZZA_MENU: SelfPizzaMenuItem[] = [
  {
    id: 'slice',
    name: 'Sıcak Dilim Pizza',
    price: 40,
    fullnessGain: 35,
    desc: '+35 Tokluk · 20 sn hızlı yürüme/koşma',
  },
  {
    id: 'medium',
    name: 'Kopernik Karışık Orta Boy',
    price: 90,
    fullnessGain: 100,
    desc: '%100 Tokluk · 40 sn +%15 motor hızı',
  },
  {
    id: 'super',
    name: 'Dev "Böhöhöyt" Süper Menü',
    price: 180,
    fullnessGain: 100,
    desc: '%100 Tokluk · 60 sn +%25 bahşiş & süper enerji',
  },
];

export class HUDManager {
  private hudRoot = document.getElementById('hud-root')!;
  private photoBadge = document.getElementById('photo-mode-badge')!;
  private earningsEl = document.getElementById('earnings-value')!;
  private deliveredEl = document.getElementById('delivered-value')!;
  private hungerPercentEl = document.getElementById('hunger-percent')!;
  private hungerFillEl = document.getElementById('hunger-fill')!;
  private buffLabelEl = document.getElementById('buff-label')!;
  private missionTitleEl = document.getElementById('mission-title')!;
  private missionDescEl = document.getElementById('mission-desc')!;
  private missionTimerEl = document.getElementById('mission-timer')!;
  private missionMetaEl = document.getElementById('mission-meta')!;

  private timeBadge = document.getElementById('time-badge')!;
  private qualityBadge = document.getElementById('quality-badge')!;
  private soundBadge = document.getElementById('sound-badge')!;
  private speedRow = document.getElementById('speedometer-row')!;
  private speedValue = document.getElementById('speed-value')!;
  private districtLabel = document.getElementById('district-label')!;
  private controlsPanel = document.getElementById('controls-panel')!;
  private interactionPrompt = document.getElementById('interaction-prompt')!;
  private toastContainer = document.getElementById('toast-container')!;

  private phoneOverlay = document.getElementById('phone-overlay')!;
  private phoneOrdersList = document.getElementById('phone-orders-list')!;
  private phoneSelfList = document.getElementById('phone-self-list')!;
  private tabOrdersBtn = document.getElementById('tab-orders-btn')!;
  private tabSelfBtn = document.getElementById('tab-self-btn')!;
  private phoneCloseBtn = document.getElementById('phone-close-btn')!;

  private bigMapOverlay = document.getElementById('bigmap-overlay')!;
  private bigMapCanvas = document.getElementById('bigmap-canvas') as HTMLCanvasElement;
  private clearPinBtn = document.getElementById('clear-pin-btn')!;
  private closeBigMapBtn = document.getElementById('close-bigmap-btn')!;

  private miniMapCanvas = document.getElementById('minimap-canvas') as HTMLCanvasElement;
  private chaosBanner = document.getElementById('chaos-banner')!;
  private chaosTimerEl = document.getElementById('chaos-timer')!;
  private radarFlashEl = document.getElementById('radar-flash')!;
  private raceHudEl = document.getElementById('race-hud')!;
  private raceCpEl = document.getElementById('race-cp')!;
  private startScreen = document.getElementById('start-screen')!;
  private btnStartGame = document.getElementById('btn-start-game')!;
  private btnToggleAbout = document.getElementById('btn-toggle-about')!;
  private bentoAboutPanel = document.getElementById('bento-about-panel')!;
  private pointerLockHint = document.getElementById('pointer-lock-hint')!;

  public isPhoneOpen = false;
  public isBigMapOpen = false;
  public isPhotoMode = false;
  public isChaosBlocked = false;
  public customPin: THREE.Vector3 | null = null;
  private activePhoneTab: 'orders' | 'self' = 'orders';
  private isNearShopForSelfOrder = false;

  constructor(
    private city: CityBuilder,
    private missions: MissionSystem,
    private onPhoneToggleSound: () => void,
    private onBuySelfPizza: (item: SelfPizzaMenuItem) => void,
    private onEatCustomerPizza: () => void,
    private onStartGame: () => void,
    private onPointerLockSync: (viaUserClick: boolean) => void
  ) {
    this.btnStartGame.addEventListener('click', () => {
      this.startScreen.classList.add('hidden');
      if (!this.isPhotoMode) {
        this.hudRoot.classList.remove('photo-hidden');
      }
      this.onStartGame();
    });

    this.btnToggleAbout.addEventListener('click', () => {
      this.bentoAboutPanel.classList.toggle('hidden');
    });

    this.phoneCloseBtn.addEventListener('click', () => this.togglePhone(false, true));
    this.tabOrdersBtn.addEventListener('click', () => this.setPhoneTab('orders'));
    this.tabSelfBtn.addEventListener('click', () => this.setPhoneTab('self'));
    this.closeBigMapBtn.addEventListener('click', () => this.toggleBigMap(false, true));
    this.clearPinBtn.addEventListener('click', () => {
      this.customPin = null;
      this.showToast('Özel GPS pini temizlendi.');
    });

    this.bigMapCanvas.addEventListener('click', (e) => this.handleBigMapClick(e));
    this.buildStaticMiniMapCache();
    this.renderPhoneOrders();
    this.renderSelfPizzaMenu();
  }

  private staticMiniMapCanvas: HTMLCanvasElement | null = null;
  private readonly miniMapCacheHalf = 500;

  private buildStaticMiniMapCache(): void {
    const size = this.miniMapCacheHalf * 2;
    const off = document.createElement('canvas');
    off.width = size;
    off.height = size;
    const ctx = off.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);

    ctx.translate(this.miniMapCacheHalf, this.miniMapCacheHalf);

    // Sea strip (z > 300)
    ctx.fillStyle = '#0369a1';
    ctx.fillRect(-500, 300, 1000, 200);

    // Roads
    ctx.fillStyle = '#334155';
    for (const r of this.city.roads) {
      ctx.fillRect(r.x - r.width / 2, r.z - r.depth / 2, r.width, r.depth);
    }

    // Buildings
    for (const b of this.city.buildings) {
      ctx.fillStyle = b.isShop ? '#ff6b1a' : '#64748b';
      ctx.fillRect(b.x - b.width / 2, b.z - b.depth / 2, b.width, b.depth);
    }

    this.staticMiniMapCanvas = off;
  }

  public setPhoneTab(tab: 'orders' | 'self'): void {
    this.activePhoneTab = tab;
    this.tabOrdersBtn.classList.toggle('active', tab === 'orders');
    this.tabSelfBtn.classList.toggle('active', tab === 'self');
    this.phoneOrdersList.classList.toggle('hidden', tab !== 'orders');
    this.phoneSelfList.classList.toggle('hidden', tab !== 'self');
    if (tab === 'self') {
      this.renderSelfPizzaMenu();
    }
  }

  public openPhoneOnSelfMenu(): void {
    this.setPhoneTab('self');
    this.togglePhone(true);
  }

  public togglePhone(force?: boolean, viaClick = false): void {
    const next = force !== undefined ? force : !this.isPhoneOpen;
    if (next === this.isPhoneOpen) return;
    this.isPhoneOpen = next;
    this.phoneOverlay.classList.toggle('closed', !this.isPhoneOpen);
    if (this.isPhoneOpen) {
      if (document.pointerLockElement) {
        document.exitPointerLock();
      }
      this.onPhoneToggleSound();
      this.renderPhoneOrders();
      this.renderSelfPizzaMenu();
      if (this.isBigMapOpen) this.toggleBigMap(false);
    } else if (!this.isBigMapOpen) {
      this.onPointerLockSync(viaClick);
    }
  }

  public toggleBigMap(force?: boolean, viaClick = false): void {
    const next = force !== undefined ? force : !this.isBigMapOpen;
    if (next === this.isBigMapOpen) return;
    this.isBigMapOpen = next;
    this.bigMapOverlay.classList.toggle('hidden', !this.isBigMapOpen);
    if (this.isBigMapOpen) {
      if (document.pointerLockElement) {
        document.exitPointerLock();
      }
      if (this.isPhoneOpen) this.togglePhone(false);
    } else if (!this.isPhoneOpen) {
      this.onPointerLockSync(viaClick);
    }
  }

  public setPointerLockHint(visible: boolean): void {
    this.pointerLockHint.classList.toggle('hidden', !visible);
  }

  public toggleControlsCard(): void {
    this.controlsPanel.classList.toggle('hidden');
  }

  public togglePhotoMode(): void {
    this.isPhotoMode = !this.isPhotoMode;
    this.hudRoot.classList.toggle('photo-hidden', this.isPhotoMode);
    this.photoBadge.classList.toggle('hidden', !this.isPhotoMode);
  }

  public setDayNightBadge(isNight: boolean): void {
    this.timeBadge.textContent = isNight ? '🌙 Gece' : '☀️ Gündüz';
  }

  public setQualityBadge(label: string): void {
    this.qualityBadge.textContent = `⚙️ ${label}`;
  }

  public setSoundBadge(muted: boolean): void {
    this.soundBadge.textContent = muted ? '🔇 Sessiz' : '🔊 Ses Açık';
  }

  public setInteractionPrompt(text: string | null): void {
    if (!text) {
      this.interactionPrompt.classList.add('hidden');
    } else {
      this.interactionPrompt.textContent = text;
      this.interactionPrompt.classList.remove('hidden');
    }
  }

  public showToast(message: string, isSuccess = false): void {
    const el = document.createElement('div');
    el.className = `toast${isSuccess ? ' success' : ''}`;
    el.textContent = message;
    this.toastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3400);
  }

  public setChaosState(active: boolean, secondsLeft: number): void {
    this.isChaosBlocked = active;
    this.chaosBanner.classList.toggle('hidden', !active);
    if (active) {
      this.chaosTimerEl.textContent = String(Math.ceil(secondsLeft));
    }
  }

  public triggerRadarFlash(): void {
    this.radarFlashEl.classList.add('active');
    setTimeout(() => {
      this.radarFlashEl.classList.remove('active');
    }, 220);
  }

  public setRaceHud(active: boolean, currentCp = 0, totalCp = 6): void {
    this.raceHudEl.classList.toggle('hidden', !active);
    if (active) {
      this.raceCpEl.textContent = `${currentCp}/${totalCp}`;
    }
  }

  public renderPhoneOrders(): void {
    this.phoneOrdersList.innerHTML = '';

    // Active carrying-pizza card with "Eat Customer's Pizza" button
    if (this.missions.stage === 'deliver' && this.missions.activeOrder) {
      const ord = this.missions.activeOrder;
      const activeCard = document.createElement('div');
      activeCard.className = 'order-card';
      activeCard.style.borderColor = 'rgba(249, 115, 22, 0.7)';
      activeCard.innerHTML = ord.isPizzaEaten
        ? `
        <div class="order-top">
          <span class="order-customer">⚠️ Boş Kutu Elde: ${ord.customerName}</span>
        </div>
        <div class="order-address">📍 ${ord.spot.buildingName} — Adrese git (Dikkat et!)</div>
      `
        : `
        <div class="order-top">
          <span class="order-customer">🔥 Elde Sıcak Pizza: ${ord.customerName}</span>
        </div>
        <div class="order-address">📍 ${ord.spot.buildingName}</div>
        <button class="btn-eat-customer">🍕 Müşterinin Pizzasını Ye! [X]</button>
      `;
      const eatBtn = activeCard.querySelector('button');
      if (eatBtn) {
        eatBtn.addEventListener('click', () => {
          this.onEatCustomerPizza();
        });
      }
      this.phoneOrdersList.appendChild(activeCard);
    }

    const busy = this.missions.stage !== 'idle' || this.isChaosBlocked;

    for (const order of this.missions.availableOrders) {
      const card = document.createElement('div');
      card.className = 'order-card';
      card.innerHTML = `
        <div class="order-top">
          <span class="order-customer">${order.isVip ? '👑 ' : ''}${order.customerName}</span>
          <span class="order-reward">${order.baseReward} ₺ + ${order.maxTip} ₺ Bahşiş</span>
        </div>
        <div class="order-address">📍 ${order.spot.buildingName} (${order.spot.district})</div>
        <div class="order-note">"${order.note}"</div>
        <div class="order-footer">
          <span class="order-time">⏱️ ${order.timeLimit} sn</span>
          <button class="btn-accept-order" ${busy ? 'disabled' : ''}>
            ${this.isChaosBlocked ? 'Ortalık Karışık!' : this.missions.stage !== 'idle' ? 'Aktif Görev Var' : 'Görevi Kabul Et'}
          </button>
        </div>
      `;
      const btn = card.querySelector('button')!;
      btn.addEventListener('click', () => {
        if (this.isChaosBlocked) {
          this.showToast('Önce peşindekilerden kurtul!');
          return;
        }
        if (this.missions.acceptOrder(order.id)) {
          this.togglePhone(false, true);
        }
      });
      this.phoneOrdersList.appendChild(card);
    }
  }

  public renderSelfPizzaMenu(): void {
    this.phoneSelfList.innerHTML = '';

    if (!this.isNearShopForSelfOrder) {
      const info = document.createElement('div');
      info.className = 'order-note';
      info.textContent =
        'Pizza satın almak için Kopernik Pizza dükkânının önüne veya içindeki tezgâha yaklaş!';
      this.phoneSelfList.appendChild(info);
    }

    for (const item of SELF_PIZZA_MENU) {
      const canAfford = this.missions.earnings >= item.price;
      const enabled = this.isNearShopForSelfOrder && canAfford;
      const card = document.createElement('div');
      card.className = 'order-card';
      card.innerHTML = `
        <div class="order-top">
          <span class="order-customer">${item.name}</span>
          <span class="order-reward">${item.price} ₺</span>
        </div>
        <div class="order-note">${item.desc}</div>
        <div class="order-footer">
          <span class="order-time">Mevcut: ${this.missions.earnings} ₺</span>
          <button class="btn-accept-order" ${enabled ? '' : 'disabled'}>
            ${!this.isNearShopForSelfOrder ? 'Dükkâna Yaklaş' : canAfford ? 'Satın Al & Ye' : 'Yetersiz Bakiye'}
          </button>
        </div>
      `;
      card.querySelector('button')!.addEventListener('click', () => {
        this.onBuySelfPizza(item);
      });
      this.phoneSelfList.appendChild(card);
    }
  }

  public updateHUD(
    playerPos: THREE.Vector3,
    playerYaw: number,
    scooterPos: THREE.Vector3,
    isRiding: boolean,
    scooterSpeed: number,
    fullness: number,
    buffText: string | null
  ): void {
    this.earningsEl.textContent = `${this.missions.earnings} ₺`;
    this.deliveredEl.textContent = `${this.missions.deliveredCount} 🍕`;

    const pct = Math.max(0, Math.min(100, Math.round(fullness)));
    this.hungerPercentEl.textContent = `%${pct}`;
    this.hungerFillEl.style.width = `${pct}%`;
    this.hungerFillEl.classList.toggle('low', pct < 25);

    if (buffText) {
      this.buffLabelEl.textContent = buffText;
      this.buffLabelEl.classList.remove('hidden');
    } else {
      this.buffLabelEl.classList.add('hidden');
    }

    const distToShop = Math.hypot(
      playerPos.x - this.city.shopPosition.x,
      playerPos.z - this.city.shopPosition.z
    );
    const nearNow = distToShop < 24;
    if (nearNow !== this.isNearShopForSelfOrder) {
      this.isNearShopForSelfOrder = nearNow;
      if (this.isPhoneOpen && this.activePhoneTab === 'self') {
        this.renderSelfPizzaMenu();
      }
    }

    this.speedRow.classList.toggle('hidden', !isRiding);
    if (isRiding) {
      this.speedValue.textContent = `${Math.round(Math.abs(scooterSpeed) * 3.2)}`;
    }

    this.districtLabel.textContent = `📍 ${this.city.getDistrictName(playerPos.x, playerPos.z)}`;

    // Mission card
    if (this.missions.stage === 'idle' || !this.missions.activeOrder) {
      this.missionTitleEl.textContent = 'GÖREV YOK · TELEFONU AÇ';
      this.missionDescEl.innerHTML =
        'Yeni sipariş almak için <kbd>1</kbd> tuşuna basıp Kopernik Kurye uygulamasını aç.';
      this.missionTimerEl.classList.add('hidden');
      this.missionMetaEl.classList.add('hidden');
    } else {
      const ord = this.missions.activeOrder;
      const secs = Math.ceil(this.missions.timeLeft);
      const mm = String(Math.floor(secs / 60)).padStart(2, '0');
      const ss = String(secs % 60).padStart(2, '0');
      this.missionTimerEl.textContent = `${mm}:${ss}`;
      this.missionTimerEl.classList.remove('hidden');

      if (this.missions.stage === 'pickup') {
        this.missionTitleEl.textContent = `GÖREV ${this.missions.missionNumber} · PİZZAYI AL`;
        this.missionDescEl.textContent =
          'Kopernik Pizza dükkânının önündeki sarı halkaya git ve sıcak pizzayı al.';
      } else if (ord.isPizzaEaten) {
        this.missionTitleEl.textContent = `⚠️ BOŞ KUTU · TESLİMAT`;
        this.missionDescEl.textContent =
          '⚠️ Siparişi Yedin! Boş kutuyu adrese götür (Dikkat et)';
      } else {
        this.missionTitleEl.textContent = `GÖREV ${this.missions.missionNumber} · TESLİMAT`;
        this.missionDescEl.textContent = `${ord.customerName} — ${ord.spot.buildingName} (${ord.spot.district}) adresine teslim et!`;
      }
      this.missionMetaEl.textContent = `Not: "${ord.note}"`;
      this.missionMetaEl.classList.remove('hidden');
    }

    this.drawMiniMap(playerPos, playerYaw, scooterPos);
    if (this.isBigMapOpen) {
      this.drawBigMap(playerPos, scooterPos);
    }
  }

  private drawMiniMap(
    playerPos: THREE.Vector3,
    playerYaw: number,
    scooterPos: THREE.Vector3
  ): void {
    const ctx = this.miniMapCanvas.getContext('2d')!;
    const size = this.miniMapCanvas.width;
    const half = size / 2;
    const scale = 0.65;

    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half, 0, Math.PI * 2);
    ctx.clip();

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, size, size);

    ctx.save();
    ctx.translate(half, half);
    ctx.rotate(playerYaw);

    // Draw cached static city map (sea, roads, buildings) in one drawImage call
    if (this.staticMiniMapCanvas) {
      const fullSize = this.miniMapCacheHalf * 2 * scale;
      ctx.drawImage(
        this.staticMiniMapCanvas,
        (-this.miniMapCacheHalf - playerPos.x) * scale,
        (-this.miniMapCacheHalf - playerPos.z) * scale,
        fullSize,
        fullSize
      );
    }

    // Scooter marker
    const sx = (scooterPos.x - playerPos.x) * scale;
    const sz = (scooterPos.z - playerPos.z) * scale;
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.arc(sx, sz, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Mission target
    const target = this.missions.getTargetPosition();
    if (target) {
      const tx = (target.x - playerPos.x) * scale;
      const tz = (target.z - playerPos.z) * scale;
      ctx.fillStyle = this.missions.stage === 'pickup' ? '#facc15' : '#4ade80';
      ctx.beginPath();
      ctx.arc(tx, tz, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Custom GPS pin
    if (this.customPin) {
      const px = (this.customPin.x - playerPos.x) * scale;
      const pz = (this.customPin.z - playerPos.z) * scale;
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(px, pz, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gold Külliye Landmark Icon
    const palX = (this.city.palacePosition.x - playerPos.x) * scale;
    const palZ = (this.city.palacePosition.z - playerPos.z) * scale;
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(palX, palZ - 6);
    ctx.lineTo(palX + 5, palZ);
    ctx.lineTo(palX, palZ + 6);
    ctx.lineTo(palX - 5, palZ);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Akasya Durağı Yellow Taxi Icon on Mini-Map
    const akX = (this.city.akasyaPosition.x - playerPos.x) * scale;
    const akZ = (this.city.akasyaPosition.z - playerPos.z) * scale;
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.fillRect(akX - 5, akZ - 3.5, 10, 7);
    ctx.strokeRect(akX - 5, akZ - 3.5, 10, 7);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 7px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('T', akX, akZ + 2.5);

    ctx.restore();

    // Player arrow at center
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.moveTo(half, half - 8);
    ctx.lineTo(half - 6, half + 6);
    ctx.lineTo(half, half + 3);
    ctx.lineTo(half + 6, half + 6);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  private drawBigMap(playerPos: THREE.Vector3, scooterPos: THREE.Vector3): void {
    const ctx = this.bigMapCanvas.getContext('2d')!;
    const w = this.bigMapCanvas.width;
    const h = this.bigMapCanvas.height;
    const worldSpan = this.city.worldHalfSize * 2;
    const scale = Math.min(w / worldSpan, h / worldSpan) * 0.94;
    const cx = w / 2;
    const cy = h / 2;

    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, w, h);

    const toScreen = (wx: number, wz: number): [number, number] => [
      cx + wx * scale,
      cy + wz * scale,
    ];

    // Sea strip on big map (z > 300)
    const [seaX, seaZ] = toScreen(-this.city.worldHalfSize, 300);
    ctx.fillStyle = '#075985';
    ctx.fillRect(seaX, seaZ, worldSpan * scale, 90 * scale);

    // Roads
    ctx.fillStyle = '#1e293b';
    for (const r of this.city.roads) {
      const [rx, rz] = toScreen(r.x - r.width / 2, r.z - r.depth / 2);
      ctx.fillRect(rx, rz, r.width * scale, r.depth * scale);
    }

    // Buildings
    for (const b of this.city.buildings) {
      const [bx, bz] = toScreen(b.x - b.width / 2, b.z - b.depth / 2);
      ctx.fillStyle = b.isShop ? '#ff6b1a' : '#475569';
      ctx.fillRect(bx, bz, b.width * scale, b.depth * scale);
      if (b.name) {
        ctx.fillStyle = '#cbd5e1';
        ctx.font = '10px Segoe UI, sans-serif';
        ctx.fillText(b.name, bx, bz - 3);
      }
    }

    // Shop marker
    const [shx, shz] = toScreen(this.city.pickupPosition.x, this.city.pickupPosition.z);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(shx, shz, 7, 0, Math.PI * 2);
    ctx.fill();

    // Gold Külliye Icon on Big Map
    const [pkx, pkz] = toScreen(this.city.palacePosition.x, this.city.palacePosition.z);
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pkx, pkz - 9);
    ctx.lineTo(pkx + 8, pkz);
    ctx.lineTo(pkx, pkz + 9);
    ctx.lineTo(pkx - 8, pkz);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Akasya Durağı Yellow Taxi Icon on Big Map
    const [akx, akz] = toScreen(this.city.akasyaPosition.x, this.city.akasyaPosition.z);
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.fillRect(akx - 8, akz - 5, 16, 10);
    ctx.strokeRect(akx - 8, akz - 5, 16, 10);
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 9px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('T', akx, akz + 3);

    // Scooter
    const [scx, scz] = toScreen(scooterPos.x, scooterPos.z);
    ctx.fillStyle = '#fb923c';
    ctx.beginPath();
    ctx.arc(scx, scz, 6, 0, Math.PI * 2);
    ctx.fill();

    // Mission target
    const target = this.missions.getTargetPosition();
    if (target) {
      const [tx, tz] = toScreen(target.x, target.z);
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.arc(tx, tz, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Custom GPS Pin
    if (this.customPin) {
      const [px, pz] = toScreen(this.customPin.x, this.customPin.z);
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(px, pz, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player
    const [plx, plz] = toScreen(playerPos.x, playerPos.z);
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(plx, plz, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  private handleBigMapClick(e: MouseEvent): void {
    const rect = this.bigMapCanvas.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * this.bigMapCanvas.width;
    const clickY = ((e.clientY - rect.top) / rect.height) * this.bigMapCanvas.height;

    const w = this.bigMapCanvas.width;
    const h = this.bigMapCanvas.height;
    const worldSpan = this.city.worldHalfSize * 2;
    const scale = Math.min(w / worldSpan, h / worldSpan) * 0.94;

    const wx = THREE.MathUtils.clamp((clickX - w / 2) / scale, -this.city.worldHalfSize, this.city.worldHalfSize);
    const wz = THREE.MathUtils.clamp((clickY - h / 2) / scale, -this.city.worldHalfSize, this.city.worldHalfSize);

    this.customPin = new THREE.Vector3(wx, 0, wz);
    this.showToast('Özel GPS pini bırakıldı! 3D yön okunu takip et.');
  }
}
