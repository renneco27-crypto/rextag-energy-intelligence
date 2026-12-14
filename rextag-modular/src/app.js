const Fx = Math.PI / 180;
  const zx = (e) => Math.min(1, Math.max(0, e));
  const Bx = (e) => e * e * (3 - e * 2);
  const Vx = (e, t, n) => Bx(zx((e - t) / (n - t)));
  function Hx(e, t, n) {
    const i = (90 - e) * Fx;
    const r = (t + 180) * Fx;
    return new Rp(-n * Math.sin(i) * Math.cos(r), n * Math.cos(i), n * Math.sin(i) * Math.sin(r));
  }
  function Gx(e, t, n, i, r = 56) {
    const a = e.angleTo(t);
    const s = [];
    for (let o = 0; o <= r; o++) {
      const l = o / r;
      const c = new Rp()
        .copy(e)
        .multiplyScalar(Math.sin((1 - l) * a) / Math.sin(a))
        .addScaledVector(t, Math.sin(l * a) / Math.sin(a));
      c.normalize().multiplyScalar(n * (1 + Math.sin(l * Math.PI) * i));
      s.push(c);
    }
    return new Pm().setFromPoints(s);
  }
  function Wx(e) {
    const t = document.createElement('canvas');
    t.width = 512;
    t.height = 320;
    const n = t.getContext('2d');
    n.fillStyle = 'rgba(10,12,17,0.94)';
    n.fillRect(0, 0, 512, 320);
    n.strokeStyle = 'rgba(120,140,170,0.35)';
    n.strokeRect(4.5, 4.5, 503, 311);
    n.strokeRect(10.5, 10.5, 491, 299);
    const i = (e, t) => e + Math.random() * (t - e);
    if (e === 'wells') {
      for (let a = 0; a < 230; a++) {
        const e = i(18, 494);
        const t = i(18, 302);
        const r = Math.random() < 0.08 ? i(2.2, 3.4) : i(0.8, 1.8);
        n.fillStyle = `rgba(251,191,36,${i(0.45, 0.95)})`;
        n.beginPath();
        n.arc(e, t, r, 0, Math.PI * 2);
        n.fill();
      }
    } else if (e === 'pipelines') {
      n.strokeStyle = 'rgba(249,115,22,0.9)';
      n.lineWidth = 1.4;
      for (let e = 0; e < 13; e++) {
        n.beginPath();
        n.moveTo(i(18, 494), i(18, 302));
        n.bezierCurveTo(i(0, 512), i(0, 320), i(0, 512), i(0, 320), i(18, 494), i(18, 302));
        n.stroke();
      }
      n.fillStyle = 'rgba(249,115,22,0.95)';
      for (let e = 0; e < 10; e++) {
        n.beginPath();
        n.arc(i(30, 482), i(30, 290), 2.4, 0, Math.PI * 2);
        n.fill();
      }
    } else if (e === 'power') {
      n.strokeStyle = 'rgba(6,182,212,0.85)';
      n.lineWidth = 1.2;
      for (let e = 0; e < 8; e++) {
        n.beginPath();
        let e = i(10, 60);
        let t = i(20, 300);
        n.moveTo(e, t);
        for (let r = 0; r < 7; r++) {
          e += i(30, 70);
          t += i(-60, 60);
          n.lineTo(e, t);
        }
        n.stroke();
      }
      n.strokeStyle = 'rgba(6,182,212,0.9)';
      for (let e = 0; e < 9; e++) {
        const e = i(20, 480);
        const t = i(20, 290);
        n.strokeRect(e - 3, t - 3, 6, 6);
      }
    } else {
      n.strokeStyle = 'rgba(16,185,129,0.28)';
      n.lineWidth = 1;
      for (let e = 16; e < 512; e += 32) {
        n.beginPath();
        n.moveTo(e, 8);
        n.lineTo(e, 312);
        n.stroke();
      }
      for (let e = 16; e < 320; e += 32) {
        n.beginPath();
        n.moveTo(8, e);
        n.lineTo(504, e);
        n.stroke();
      }
      n.strokeStyle = 'rgba(16,185,129,0.95)';
      n.lineWidth = 1.6;
      for (let e = 0; e < 4; e++) {
        n.beginPath();
        n.moveTo(0, i(40, 300));
        n.bezierCurveTo(170, i(0, 320), 340, i(0, 320), 512, i(40, 300));
        n.stroke();
      }
    }
    const r = new Ag(t);
    r.colorSpace = Bd;
    return r;
  }
  const jx = [
    [-95.37, 29.76],
    [-102.08, 31.99],
    [-97.52, 35.47],
    [-87.63, 41.88],
    [-74.01, 40.71],
    [-118.24, 34.05],
    [-104.99, 39.74],
    [-84.39, 33.75],
    [-106.49, 31.76],
    [-93.27, 44.98],
    [-111.89, 40.76],
    [-90.05, 35.15],
    [-96.8, 32.78],
    [-82.5, 27.9],
  ];
  const Xx = [
    [0, 1],
    [0, 2],
    [0, 13],
    [0, 7],
    [0, 11],
    [1, 6],
    [2, 6],
    [2, 3],
    [3, 4],
    [3, 9],
    [5, 8],
    [5, 10],
    [7, 12],
    [11, 12],
    [6, 10],
    [8, 2],
  ];
  const qx = [
    [4, 3],
    [5, 8],
    [9, 3],
    [6, 9],
  ];
  class Yx {
    constructor(e, t) {
      window.__RX_THREE = {
        WebGLRenderer: kx,
        Scene: Of,
        PerspectiveCamera: Lv,
        CanvasTexture: Ag,
        BufferGeometry: Pm,
        BufferAttribute: mm,
        ShaderMaterial: Bg,
        Mesh: eg,
        Raycaster: qv,
      };
      this.canvas = e;
      this.onState = t;
      this.ranges = [];
      this.active = 's1';
      this.t = 0;
      this.white = 0;
      this.mouse = new Tp(0, 0);
      this.mouseVX = 0;
      this.lastMouseX = null;
      this.hoverGlobe = false;
      this.hoverTurbine = -1;
      this.hoverPart = null;
      this.dragging = false;
      this.spin = 0;
      this.spinVel = 0.03;
      this.lightsU = 1.2;
      this.bladeSpeed = 1.4;
      this.lean = 0;
      this.anchors = {};
      this.introT = 0;
      this.clock = new Kv();
      this.stateTick = 0;
      this.whiteEl = null;
      this.whiteColor = new If(1910324);
      this.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.camPos = new Rp(0, 0.9, 7.4);
      this.camLook = new Rp(0, -0.1, 0);
      this.tgtPos = this.camPos.clone();
      this.tgtLook = this.camLook.clone();
      this.tgtFov = 40;
      this.fov = 40;
      this.camUp = new Rp(0, 1, 0);
      this.raycaster = new qv();
      this.disposed = false;
      try {
        this.renderer = new kx({
          canvas: e,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        });
      } catch (Mb) {
        this.renderer = null;
        return;
      }
      this.renderer.setClearColor(0, 0);
      this.scene = new Of();
      this.camera = new Lv(40, 1, 0.01, 120);
      this.camera.position.copy(this.camPos);
      this.buildWorld();
      this.K = this.computeTargets();
      this.bindEvents();
      this.resize = this.resize.bind(this);
      window.addEventListener('resize', this.resize);
      this.resize();
      this.loop = this.loop.bind(this);
      this.raf = requestAnimationFrame(this.loop);
    }
    buildWorld() {
      const e = this.scene;
      const t = new Uv(14674175, 0.55);
      e.add(t);
      const n = new Iv(16773596, 1.15);
      n.position.set(5, 3, 4);
      e.add(n);
      const s = new yv();
      const st = s.load('/textures/starfield.jpg');
      const o = s.load('/textures/earth-dark.jpg');
      const l = s.load('/textures/earth-night.jpg');
      [st, o, l].forEach((e) => {
        e.colorSpace = Bd;
        e.anisotropy = 4;
      });
      st.wrapS = st.wrapT = 1000;
      st.repeat.set(3, 2);
      this.starMat = new Hg({
        color: new If(0),
        emissive: new If(16777215),
        emissiveMap: st,
        alphaMap: st,
        emissiveIntensity: 1.45,
        roughness: 1,
        metalness: 0,
        side: 1,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      this.starMesh = new eg(new Ig(48, 64, 32), this.starMat);
      this.starMesh.visible = false;
      e.add(this.starMesh);
      this.earthGroup = new Af();
      e.add(this.earthGroup);
      const _flC = document.createElement('canvas');
      _flC.width = 512;
      _flC.height = 288;
      const _flCtx = _flC.getContext('2d');
      _flCtx.fillStyle = '#000';
      _flCtx.fillRect(0, 0, 512, 288);
      const _flTex = new Ag(_flC);
      this._fl = {
        c: _flC,
        ctx: _flCtx,
        tex: _flTex,
        w: 512,
        h: 288,
        trail: [],
        inside: false,
        reveal: 0,
        fadeAfter: 0,
        lastMove: 0,
        tx: 256,
        ty: 144,
        hx: 256,
        hy: 144,
        vx: 0,
        vy: 0,
        hoverMode: 1,
      };
      const em = new Bg({
        transparent: true,
        uniforms: {
          uMap: {
            value: o,
          },
          uEmissiveMap: {
            value: l,
          },
          uEmissiveColor: {
            value: new If(16771266),
          },
          uEmissive: {
            value: this.lightsU,
          },
          uOpacity: {
            value: 1,
          },
          uReveal: {
            value: 0,
          },
          uFluidMask: {
            value: _flTex,
          },
          uHoverMode: {
            value: 1,
          },
        },
        vertexShader:
          'varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying vec3 vLP; varying vec2 vScrUv; void main(){ vUv=uv; vLP=normalize(position); vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); vec4 cp=projectionMatrix*mv; vScrUv=cp.xy/cp.w*0.5+0.5; gl_Position=cp; }',
        fragmentShader:
          'uniform sampler2D uMap; uniform sampler2D uEmissiveMap; uniform sampler2D uFluidMask; uniform vec3 uEmissiveColor; uniform float uEmissive; uniform float uOpacity; uniform float uReveal; uniform float uHoverMode; varying vec2 vUv; varying vec3 vN; varying vec3 vV; varying vec3 vLP; varying vec2 vScrUv; void main(){ vec3 N=normalize(vN); vec3 V=normalize(vV); vec3 L=normalize(vec3(0.65,0.45,0.62)); float diff=max(dot(N,L),0.0)*0.85+0.28; vec3 H=normalize(L+V); float spec=pow(max(dot(N,H),0.0),28.0)*0.16; vec3 baseCol=texture2D(uMap,vUv).rgb*diff+vec3(0.14,0.32,0.52)*spec; vec3 nightCol=texture2D(uEmissiveMap,vUv).rgb*uEmissiveColor*uEmissive; float curveCoord=dot(normalize(vLP),normalize(vec3(0.42,0.74,0.52)))*0.5+0.5; float edge=mix(1.32,-0.32,uReveal); float mask=smoothstep(edge-0.18,edge+0.26,curveCoord); float wave=exp(-pow((curveCoord-edge)*6.0,2.0))*sin(clamp(uReveal,0.0,1.0)*3.14159)*0.32; float fm=texture2D(uFluidMask,clamp(vScrUv,0.0,1.0)).r; float lightsMask=mix(1.0,fm,uHoverMode); vec3 lit=baseCol+nightCol*lightsMask+vec3(0.28,0.72,1.0)*wave*(1.0-uHoverMode); vec3 col=mix(vec3(0.004,0.006,0.012),lit,mask); gl_FragColor=vec4(col,uOpacity); }',
      });
      Object.defineProperty(em, 'opacity', {
        configurable: true,
        get() {
          return this.uniforms.uOpacity.value;
        },
        set(v) {
          this.uniforms.uOpacity.value = v;
        },
      });
      Object.defineProperty(em, 'emissiveIntensity', {
        configurable: true,
        get() {
          return this.uniforms.uEmissive.value;
        },
        set(v) {
          this.uniforms.uEmissive.value = v;
        },
      });
      this.earthMat = em;
      this.earth = new eg(new Ig(2, 96, 96), this.earthMat);
      this.earthGroup.add(this.earth);
      const c = new Bg({
        transparent: true,
        blending: 2,
        depthWrite: false,
        uniforms: {
          uColor: {
            value: new If(3718648),
          },
          uA: {
            value: 1,
          },
          uReveal: {
            value: 0,
          },
        },
        vertexShader:
          'varying vec3 vN; varying vec3 vV; varying vec3 vLP; void main(){ vLP=normalize(position); vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
        fragmentShader:
          'uniform vec3 uColor; uniform float uA; uniform float uReveal; varying vec3 vN; varying vec3 vV; varying vec3 vLP; void main(){ float ndv=clamp(1.0-abs(dot(normalize(vN),normalize(vV))),0.0,1.0); float core=pow(ndv,7.0); float mid=pow(ndv,3.2); float outer=pow(ndv,1.8); float curveCoord=dot(normalize(vLP),normalize(vec3(0.42,0.74,0.52)))*0.5+0.5; float edge=mix(1.32,-0.32,uReveal); float mask=smoothstep(edge-0.22,edge+0.28,curveCoord); vec3 col=vec3(0.92,0.98,1.0)*core*1.15+vec3(0.18,0.68,1.0)*mid*0.85+vec3(0.05,0.28,0.72)*outer*0.38; float a=clamp((core*0.95+mid*0.65+outer*0.25)*uA*mask,0.0,1.0); gl_FragColor=vec4(col,a); }',
      });
      this.rimMat = c;
      const u = new eg(new Ig(2.065, 96, 96), c);
      u.renderOrder = 2;
      this.earthGroup.add(u);
      this.lines = [];
      this.nodeNetGroup = new Af();
      this.nodeNetGroup.visible = false;
      this.earthGroup.add(this.nodeNetGroup);
      this.lineMats = [];
      const _hubs = [
        [31.8, -102.3],
        [29.7, -95.3],
        [30, -92.1],
        [35.98, -96.77],
        [40.4, -79.9],
        [48.1, -103.6],
        [39, -77.5],
        [41.8, -87.6],
        [51.05, -114.07],
        [39.74, -104.99],
        [34.05, -118.24],
        [33.45, -112.07],
        [40.71, -74],
        [33.75, -84.39],
      ].map((c) => Hx(c[0], c[1], 2.014));
      const _arcs = [
        [0, 1, 0.052, 0.01, 0.34, 16752196],
        [0, 3, 0.048, 0.03, 0.36, 16752196],
        [1, 2, 0.034, 0.05, 0.38, 16752196],
        [0, 11, 0.062, 0.04, 0.42, 16752196],
        [11, 10, 0.045, 0.08, 0.46, 5032447],
        [0, 9, 0.058, 0.06, 0.44, 5032447],
        [9, 5, 0.065, 0.1, 0.48, 5032447],
        [5, 8, 0.068, 0.12, 0.52, 8246268],
        [8, 9, 0.085, 0.14, 0.56, 5032447],
        [5, 3, 0.072, 0.08, 0.48, 5032447],
        [3, 7, 0.058, 0.1, 0.5, 5032447],
        [9, 3, 0.055, 0.07, 0.45, 8246268],
        [2, 13, 0.055, 0.11, 0.5, 16752196],
        [13, 6, 0.052, 0.15, 0.54, 5032447],
        [2, 4, 0.082, 0.14, 0.58, 5032447],
        [4, 6, 0.038, 0.18, 0.58, 8246268],
        [6, 12, 0.036, 0.2, 0.62, 5032447],
        [4, 12, 0.042, 0.19, 0.6, 8246268],
        [7, 4, 0.052, 0.16, 0.56, 5032447],
        [7, 12, 0.078, 0.22, 0.66, 8246268],
        [1, 13, 0.068, 0.12, 0.54, 16752196],
        [0, 6, 0.115, 0.18, 0.7, 8246268],
        [10, 9, 0.082, 0.16, 0.62, 5032447],
        [8, 7, 0.105, 0.2, 0.72, 5032447],
      ];
      _arcs.forEach(([a, b, h, w0, w1, col]) => {
        const g = Gx(_hubs[a], _hubs[b], 2.014, h, 56);
        g.setDrawRange(0, 0);
        const lm = new cg({
          color: col,
          transparent: true,
          opacity: 0,
          blending: 2,
          depthWrite: false,
        });
        const ln = new vg(g, lm);
        ln.userData = {
          w0,
          w1,
          segs: 56,
        };
        this.lines.push(ln);
        this.nodeNetGroup.add(ln);
        this.lineMats.push({
          m: lm,
          o: col === 16752196 ? 0.84 : 0.68,
        });
      });
      const _npPos = new Float32Array(_hubs.length * 3);
      _hubs.forEach((v, idx) => {
        _npPos[idx * 3] = v.x;
        _npPos[idx * 3 + 1] = v.y;
        _npPos[idx * 3 + 2] = v.z;
      });
      const _ng = new Pm();
      _ng.setAttribute('position', new mm(_npPos, 3));
      const _sp = (function () {
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const x = c.getContext('2d');
        const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.25, 'rgba(125,220,255,0.92)');
        g.addColorStop(0.6, 'rgba(56,189,248,0.32)');
        g.addColorStop(1, 'rgba(56,189,248,0)');
        x.fillStyle = g;
        x.fillRect(0, 0, 64, 64);
        return new Ag(c);
      })();
      const _nm = new _g({
        size: 0.115,
        map: _sp,
        transparent: true,
        opacity: 0,
        color: 10873087,
        blending: 2,
        depthWrite: false,
        sizeAttenuation: true,
      });
      const _nc = new _g({
        size: 0.042,
        map: _sp,
        transparent: true,
        opacity: 0,
        color: 16777215,
        blending: 2,
        depthWrite: false,
        sizeAttenuation: true,
      });
      this.nodeNetGroup.add(new Mg(_ng, _nm), new Mg(_ng, _nc));
      this.lineMats.push(
        {
          m: _nm,
          o: 0.92,
        },
        {
          m: _nc,
          o: 0.98,
        },
      );
      const f = Hx(38.5, -98.5, 2);
      this.UP = f.clone().normalize();
      const m = Hx(28.5, -90.5, 2).clone().sub(f);
      this.TAN = m.sub(this.UP.clone().multiplyScalar(m.dot(this.UP))).normalize();
      const g = (function () {
        const e = new Ng(0.013, 0.03, 0.62, 14);
        e.translate(0, 0.31, 0);
        const t = new Lg(0.062, 0.052, 0.1);
        t.translate(0, 0.635, 0.01);
        const n = new Ig(0.021, 16, 16);
        n.translate(0, 0.635, 0.072);
        const i = new Lg(0.014, 0.34, 0.042);
        i.translate(0, 0.19, 0);
        return {
          tower: e,
          nacelle: t,
          hub: n,
          blade: i,
        };
      })();
      this.turbineMat = new Hg({
        color: 15133426,
        roughness: 0.55,
        metalness: 0.15,
      });
      this.turbines = [];
      [Hx(31.8, -102.3, 2), Hx(29.7, -95.3, 2)].forEach((e, t) => {
        const n = new Af();
        const i = new Af();
        const o = new Af();
        n.add(i);
        const l = e.clone().normalize();
        const c = this.TAN.clone().negate();
        const u = new Rp().crossVectors(l, c).normalize();
        c.crossVectors(u, l).normalize();
        n.matrixAutoUpdate = true;
        n.quaternion.setFromRotationMatrix(new Qp().makeBasis(u, l, c));
        n.position.copy(e).multiplyScalar(1);
        n.scale.setScalar(0.42);
        n.userData = {
          idx: t,
          rotor: o,
          lean: i,
          slot: i,
        };
        this.earthGroup.add(n);
        this.turbines.push(n);
      });
      this.wallMat = new Bg({
        transparent: true,
        depthWrite: false,
        side: 0,
        uniforms: {
          uHole: {
            value: 0,
          },
        },
        vertexShader:
          '\n        varying vec2 vUv;\n        void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader:
          'uniform float uHole; varying vec2 vUv; void main(){ vec2 p = (vUv - 0.5) * vec2(1.28, 1.0); float t = clamp(uHole / 1.15, 0.0, 1.0); float s = mix(0.008, 1.12, t * t * (3.0 - 2.0 * t)); float r = s * 0.28; vec2 q = abs(p) - vec2(max(s - r, 0.001)); float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; float edge = exp(-abs(d) * 95.0); float dotGlow = exp(-length(p) * 48.0) * (1.0 - smoothstep(0.0, 0.10, s)); float insideSq = (1.0 - smoothstep(-0.008, 0.012, d)) * smoothstep(0.30, 0.72, t); vec3 col = vec3(1.0, 1.0, 1.0); float a = clamp(insideSq + edge * 0.52 + dotGlow * 0.58, 0.0, 1.0); gl_FragColor = vec4(col, a); }',
      });
      this.wall = new eg(new Dg(3.2, 2.5), this.wallMat);
      this.wallPos = this.UP.clone().multiplyScalar(2.6).addScaledVector(this.TAN, 1.3);
      this.wall.position.copy(this.wallPos);
      const v = this.wallPos
        .clone()
        .normalize()
        .multiplyScalar(-1)
        .addScaledVector(this.TAN, -1)
        .normalize();
      this.wall.lookAt(this.wallPos.clone().add(v));
      this.wall.visible = false;
      e.add(this.wall);
      this.exploded = new Af();
      this.center = this.UP.clone().multiplyScalar(2.72).addScaledVector(this.TAN, 3);
      this.exploded.position.copy(this.center);
      const y = this.UP;
      const _ = this.TAN.clone().negate();
      const x = new Rp().crossVectors(y, _).normalize();
      _.crossVectors(x, y).normalize();
      this.exploded.quaternion.setFromRotationMatrix(new Qp().makeBasis(x, y, _));
      e.add(this.exploded);
      this.partMeshes = [];
      this.partLeaders = [];
      const S = this.turbineMat;
      const b = [
        {
          key: 'blades',
          label: 'Rotor blades',
          build: () => {
            const e = new Af();
            const t = new Af();
            for (let n = 0; n < 3; n++) {
              const e = new eg(g.blade, S);
              e.rotation.z = n * ((Math.PI * 2) / 3);
              e.scale.setScalar(1.15);
              t.add(e);
            }
            e.add(t);
            e.userData.rotor = t;
            return e;
          },
          y: 1.05,
          side: 1,
        },
        {
          key: 'hub',
          label: 'Hub assembly',
          build: () => new eg(g.hub, S),
          y: 0.78,
          side: -1,
        },
        {
          key: 'nacelle',
          label: 'Nacelle',
          build: () => {
            const e = new eg(g.nacelle, S);
            e.scale.setScalar(1.15);
            return e;
          },
          y: 0.5,
          side: 1,
        },
        {
          key: 'tower',
          label: 'Tower',
          build: () => {
            const e = new eg(g.tower, S);
            e.scale.set(1.1, 1, 1.1);
            return e;
          },
          y: 0.1,
          side: -1,
        },
        {
          key: 'foundation',
          label: 'Foundation',
          build: () => new eg(new Ng(0.09, 0.1, 0.035, 20), S),
          y: -0.28,
          side: 1,
        },
      ];
      this.partData = {};
      b.forEach((e) => {
        const t = e.build();
        t.userData.part = {
          key: e.key,
          label: e.label,
        };
        t.userData.mat = S.clone();
        t.position.set(0, e.y, 0);
        t.traverse((n) => {
          if (n.isMesh) {
            n.material = t.userData.mat;
            n.userData.part = {
              key: e.key,
              label: e.label,
            };
          }
        });
        this.exploded.add(t);
        this.partMeshes.push(t);
        this.partData[e.key] = {
          baseY: e.y,
          obj: t,
          side: e.side,
        };
        const n = new Pm().setFromPoints([
          new Rp(0, e.y, 0),
          new Rp(e.side * 0.62, e.y + 0.06, 0),
          new Rp(e.side * 0.72, e.y + 0.06, 0),
        ]);
        const i = new vg(
          n,
          new cg({
            color: 3718648,
            transparent: true,
            opacity: 0.65,
          }),
        );
        this.exploded.add(i);
        this.partLeaders.push(i);
      });
      this.exploded.visible = false;
      this.layers = [];
      this.layerCenter = this.center.clone().addScaledVector(this.TAN, 0.25);
      this.layerGroup = new Af();
      this.layerGroup.scale.setScalar(0.66);
      this.layerGroup.position.copy(this.layerCenter);
      const w = this.UP;
      const M = this.TAN.clone();
      const E = new Rp().crossVectors(w, M).normalize();
      M.crossVectors(E, w).normalize();
      this.layerGroup.quaternion.setFromRotationMatrix(new Qp().makeBasis(E, w, M));
      e.add(this.layerGroup);
      ['wells', 'pipelines', 'power', 'fiber'].forEach((e, t) => {
        const n = new Hm({
          map: Wx(e),
          transparent: true,
          opacity: 0,
          side: 2,
          depthWrite: false,
        });
        const i = new eg(new Dg(3.4, 2.1), n);
        i.rotation.x = -1.02;
        i.position.set(0, t * 0.5, 0);
        i.userData = {
          idx: t,
          baseY: t * 0.5,
        };
        this.layerGroup.add(i);
        this.layers.push(i);
      });
      this.layerGroup.visible = false;
      this.heroTurbine = new Af();
      this.heroMat = new Hg({
        color: 15133426,
        roughness: 0.5,
        metalness: 0.2,
      });
      const T = new Af();
      const P = new Af();
      this.heroTurbine.add(T);
      this.heroTurbine.userData = {
        rotor: P,
        lean: T,
        slot: T,
      };
      this.heroTurbine.position.copy(this.layerCenter);
      this.heroTurbine.scale.setScalar(1.35);
      const L = this.UP;
      const N = this.TAN.clone().negate();
      const D = new Rp().crossVectors(L, N).normalize();
      const I = new Rp().crossVectors(D, L).normalize();
      this.heroTurbine.quaternion.setFromRotationMatrix(new Qp().makeBasis(D, L, I));
      this.heroTurbine.visible = false;
      e.add(this.heroTurbine);
      this.oilRigs = [];
      this._sweepL = new Iv(14873343, 4.2);
      this._sweepL.position.set(-6, 3.6, -4.5);
      this.scene.add(this._sweepL);
      const _rimL = new Iv(8173808, 1.15);
      _rimL.position.set(4.5, 2.8, -3.5);
      this.scene.add(_rimL);
      const _fillL = new Iv(10405096, 0.45);
      _fillL.position.set(1.5, -2, 4.5);
      this.scene.add(_fillL);
      fetch('/assets/models/oil-well-opt.glb')
        .then((r) => r.arrayBuffer())
        .then((buf) => {
          const dv = new DataView(buf);
          const jl = dv.getUint32(12, true);
          const gltf = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, jl)));
          const bo = 20 + jl + 8;
          const acc = gltf.accessors;
          const bv = gltf.bufferViews;
          const readAcc = (idx) => {
            const a = acc[idx];
            const v = bv[a.bufferView];
            const nc = {
              SCALAR: 1,
              VEC2: 2,
              VEC3: 3,
              VEC4: 4,
            }[a.type];
            const ct = a.componentType;
            const bpe = ct === 5126 || ct === 5125 ? 4 : ct === 5123 || ct === 5122 ? 2 : 1;
            const st = v.byteStride || nc * bpe;
            const off = bo + (v.byteOffset || 0) + (a.byteOffset || 0);
            const out =
              ct === 5126
                ? new Float32Array(a.count * nc)
                : ct === 5125
                  ? new Uint32Array(a.count * nc)
                  : new Uint16Array(a.count * nc);
            for (let i = 0; i < a.count; i++) {
              const o = off + i * st;
              for (let k = 0; k < nc; k++) {
                out[i * nc + k] =
                  ct === 5126
                    ? dv.getFloat32(o + k * 4, true)
                    : ct === 5125
                      ? dv.getUint32(o + k * 4, true)
                      : dv.getUint16(o + k * 2, true);
              }
            }
            return out;
          };
          const _texCache = new Map();
          const mkTex = (ti, srgb) => {
            if (ti === undefined) {
              return null;
            }
            const tx = gltf.textures[ti];
            const src =
              tx.extensions && tx.extensions.EXT_texture_webp
                ? tx.extensions.EXT_texture_webp.source
                : tx.source;
            const ck = src + ':' + (srgb ? 1 : 0);
            if (_texCache.has(ck)) {
              return _texCache.get(ck);
            }
            const im = gltf.images[src];
            const ib = bv[im.bufferView];
            const blob = new Blob([new Uint8Array(buf, bo + (ib.byteOffset || 0), ib.byteLength)], {
              type: im.mimeType || 'image/jpeg',
            });
            const u = URL.createObjectURL(blob);
            const t = new yv().load(u);
            t.flipY = false;
            t.wrapS = t.wrapT = 1000;
            if (srgb) {
              t.colorSpace = Bd;
            }
            _texCache.set(ck, t);
            return t;
          };
          const _envTex = (() => {
            const t = new yv().load('/assets/textures/pbr/env_workshop.jpg');
            t.mapping = 303;
            t.colorSpace = Bd;
            return t;
          })();
          const mats = gltf.materials.map((gm) => {
            const nm = (gm.name || '').toLowerCase();
            const p = gm.pbrMetallicRoughness || {};
            const map = mkTex(p.baseColorTexture && p.baseColorTexture.index, true);
            const mr = mkTex(p.metallicRoughnessTexture && p.metallicRoughnessTexture.index, false);
            const nor = mkTex(gm.normalTexture && gm.normalTexture.index, false);
            const emi = nm.includes('orange') ? new If(2623744) : new If(0);
            const evi = nm.includes('concrete')
              ? 0.55
              : nm.includes('orange')
                ? 1.08
                : nm.includes('chrome')
                  ? 2.15
                  : nm.includes('titanium')
                    ? 1.72
                    : nm.includes('darkiron')
                      ? 1.48
                      : 1.58;
            const m = new Hg({
              color: new If(16777215),
              map: map || null,
              roughnessMap: mr || null,
              metalnessMap: mr || null,
              normalMap: nor || null,
              roughness: p.roughnessFactor !== undefined ? p.roughnessFactor : 1,
              metalness: p.metallicFactor !== undefined ? p.metallicFactor : 1,
              emissive: emi,
              envMap: _envTex,
              envMapIntensity: evi,
              side: 2,
            });
            if (!map && p.baseColorFactor) {
              m.color.setRGB(p.baseColorFactor[0], p.baseColorFactor[1], p.baseColorFactor[2]);
            }
            if (nor && gm.normalTexture && gm.normalTexture.scale !== undefined) {
              m.normalScale.set(gm.normalTexture.scale, gm.normalTexture.scale);
            }
            return m;
          });
          const buildNodeMesh = (mIdx) => {
            const grp = new Af();
            const gm = gltf.meshes[mIdx];
            gm.primitives.forEach((pr) => {
              const g = new Pm();
              if (pr.indices !== undefined) {
                g.setIndex(new mm(readAcc(pr.indices), 1));
              }
              g.setAttribute('position', new mm(readAcc(pr.attributes.POSITION), 3));
              if (pr.attributes.NORMAL !== undefined) {
                g.setAttribute('normal', new mm(readAcc(pr.attributes.NORMAL), 3));
              }
              if (pr.attributes.TEXCOORD_0 !== undefined) {
                g.setAttribute('uv', new mm(readAcc(pr.attributes.TEXCOORD_0), 2));
              }
              grp.add(new eg(g, mats[pr.material || 0]));
            });
            return grp;
          };
          const partProtos = {};
          gltf.nodes.forEach((nd) => {
            if (nd.mesh !== undefined && nd.name) {
              partProtos[nd.name.replace(/\.\d+$/, '')] = {
                mIdx: nd.mesh,
                tr: nd.translation || [0, 0, 0],
              };
            }
          });
          const sc = 0.72 / 1.902613;
          const addWell = (slot, sMult, phase0) => {
            const root = new Af();
            root.scale.setScalar(sc * sMult);
            root.position.set(0, sc * 0.665 * sMult, 0);
            const mkPart = (name) => {
              const p = partProtos[name];
              const g = new Af();
              if (p) {
                g.position.set(p.tr[0], p.tr[1], p.tr[2]);
                g.add(buildNodeMesh(p.mIdx));
              }
              root.add(g);
              return g;
            };
            mkPart('Base');
            const beamG = mkPart('Beam');
            const crankG = mkPart('Crank');
            const pitG = mkPart('Pitman');
            const rodG = mkPart('Rod');
            slot.add(root);
            this.oilRigs.push({
              beam: beamG,
              crank: crankG,
              pitman: pitG,
              rod: rodG,
              pPx: 0.345,
              pPy: 0.34,
              n2raw: 1,
              phase: phase0,
            });
          };
          this.turbines.forEach((t, idx) => addWell(t.userData.slot, 1, idx * 2.1));
          addWell(this.heroTurbine.userData.slot, 1.15, 0.6);
        })
        .catch(() => {});
    }
    setRanges(e) {
      this.ranges = e;
    }
    bindAnchor(e, t) {
      if (t) {
        this.anchors[e] = t;
      } else {
        delete this.anchors[e];
      }
    }
    bindEvents() {
      this.onMove = (e) => {
        this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = (-e.clientY / window.innerHeight) * 2 + 1;
        if (this.lastMouseX !== null) {
          this.mouseVX = this.mouse.x - this.lastMouseX;
        }
        this.lastMouseX = this.mouse.x;
      };
      this.onDown = (e) => {
        if (this.active === 's5') {
          if (!e.target.closest('a,button,[data-ui]')) {
            this.dragging = true;
            this.dragX = e.clientX;
            this.dragY = e.clientY;
          }
        }
      };
      this.onUp = () => {
        this.dragging = false;
      };
      this.onDrag = (e) => {
        if (this.dragging) {
          this.exploded.rotation.y += (e.clientX - this.dragX) * 0.006;
          this.exploded.rotation.x = Math.max(
            -0.7,
            Math.min(0.7, this.exploded.rotation.x + (e.clientY - this.dragY) * 0.004),
          );
          this.dragX = e.clientX;
          this.dragY = e.clientY;
        }
      };
      window.addEventListener('mousemove', this.onMove, {
        passive: true,
      });
      window.addEventListener('pointerdown', this.onDown);
      window.addEventListener('pointermove', this.onDrag, {
        passive: true,
      });
      window.addEventListener('pointerup', this.onUp);
    }
    bindWhiteOverlay(e) {
      this.whiteEl = e;
    }
    resize() {
      if (!this.renderer) {
        return;
      }
      const e = window.innerWidth;
      const t = window.innerHeight;
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, e < 800 ? 1.6 : 2));
      this.renderer.setSize(e, t, false);
      this.camera.aspect = e / t;
      const n = this.camera.aspect < 0.8;
      this.fovBase = n ? 52 : 40;
      this.zoomK = n ? 1.3 : 1;
      this.camera.updateProjectionMatrix();
    }
    computeTargets() {
      const e = this.UP;
      const t = this.TAN;
      const n = (e, t, n) => new Rp(e, t, n);
      const i = (n, i) =>
        e
          .clone()
          .multiplyScalar(2)
          .addScaledVector(t, n)
          .normalize()
          .multiplyScalar(2 + i);
      return {
        s1: [
          {
            pos: n(0, 2.35, 6.7),
            look: n(0, 2.4, 0),
            fov: 40,
          },
          {
            pos: n(0, 2.3, 7.1),
            look: n(0, 2.55, 0),
            fov: 40,
          },
        ],
        s2: [
          {
            pos: n(0, 2.3, 7.1),
            look: n(0, 2.55, 0),
            fov: 40,
          },
          {
            pos: e.clone().multiplyScalar(2.95),
            look: i(0.8, 0.03),
            fov: 44,
          },
        ],
        s3: [
          {
            pos: e.clone().multiplyScalar(2.95),
            look: i(0.8, 0.03),
            fov: 44,
          },
          {
            pos: e.clone().multiplyScalar(2.45).addScaledVector(t, -0.2),
            look: i(0.8, 0.55),
            fov: 47,
          },
        ],
        s4: [
          {
            pos: e.clone().multiplyScalar(2.45).addScaledVector(t, -0.2),
            look: i(0.8, 0.55),
            fov: 47,
          },
          {
            pos: e.clone().multiplyScalar(2.6).addScaledVector(t, 2.2),
            look: this.center.clone(),
            fov: 46,
          },
        ],
        s5: [
          {
            pos: e.clone().multiplyScalar(2.6).addScaledVector(t, 2.2),
            look: this.center.clone(),
            fov: 46,
          },
          {
            pos: this.center.clone().addScaledVector(t, -3.4).addScaledVector(e, 0.5),
            look: this.center.clone().addScaledVector(e, 0.4),
            fov: 40,
          },
        ],
        s6: [
          {
            pos: this.center.clone().addScaledVector(t, -3.4).addScaledVector(e, 0.5),
            look: this.center.clone().addScaledVector(e, 0.4),
            fov: 40,
          },
          {
            pos: this.layerCenter.clone().addScaledVector(t, -3.4).addScaledVector(e, 2.3),
            look: this.layerCenter.clone().addScaledVector(e, 0.45),
            fov: 40,
          },
        ],
        s7: [
          {
            pos: this.layerCenter.clone().addScaledVector(t, -3.4).addScaledVector(e, 2.3),
            look: this.layerCenter.clone().addScaledVector(e, 0.45),
            fov: 40,
          },
          {
            pos: this.layerCenter.clone().addScaledVector(t, -2.45).addScaledVector(e, 0.28),
            look: this.layerCenter.clone().addScaledVector(e, 0.55),
            fov: 38,
          },
        ],
        s8: [
          {
            pos: this.layerCenter.clone().addScaledVector(t, -2.45).addScaledVector(e, 0.28),
            look: this.layerCenter.clone().addScaledVector(e, 0.55),
            fov: 38,
          },
          {
            pos: this.layerCenter.clone().addScaledVector(t, -2.45).addScaledVector(e, 0.28),
            look: this.layerCenter.clone().addScaledVector(e, 0.55),
            fov: 38,
          },
        ],
      };
    }
    setGlobal() {
      if (!this.ranges.length) {
        return;
      }
      const e = document.documentElement.scrollHeight - window.innerHeight;
      const t = e > 0 ? zx(window.scrollY / e) : 0;
      let n = this.ranges[this.ranges.length - 1];
      for (const f of this.ranges) {
        if (t >= f.start && t < f.end) {
          n = f;
          break;
        }
      }
      const i = zx((t - n.start) / Math.max(0.000001, n.end - n.start));
      this.localT = i;
      if (this.active !== n.id) {
        if (this.active === 's5') {
          this.exploded.rotation.set(0, 0, 0);
        }
        this.active = n.id;
      }
      this.t = i;
      const r = n.id;
      const a = this.K;
      const s = Bx(i);
      const o = a[r][0];
      const l = a[r][1];
      if (this.reenterOrbital) {
        if (!this._reenterInit) {
          this._reenterInit = true;
          this.camPos.copy(a.s1[0].pos).multiplyScalar(this.zoomK);
          this.camUp.set(0, 1, 0);
          this.camLook.set(0, 3.65, 0);
        }
        this.tgtPos.copy(a.s1[0].pos).multiplyScalar(this.zoomK);
        if (this.reenterPhase === 1) {
          this.tgtLook.set(0, 2.85, 0);
        } else {
          this.tgtLook.copy(a.s1[0].look);
        }
        this.tgtFov = a.s1[0].fov;
        this.starMesh.visible = true;
        this.starMat.opacity = this.reenterPhase === 1 ? 0 : 1;
      } else {
        this._reenterInit = false;
        this.tgtPos.copy(o.pos).lerp(l.pos, s).multiplyScalar(this.zoomK);
        this.tgtLook.copy(o.look).lerp(l.look, s);
        this.tgtFov = o.fov + (l.fov - o.fov) * s;
      }
      const _s4w = this.segT('s4', t);
      const _inS5 = r === 's5' || r === 's6' || r === 's7' || r === 's8';
      this.white = _inS5 ? 1 : Vx(_s4w, 0.48, 0.7);
      if (r === 's4' && _s4w >= 0.72 && !this._enteredSite) {
        this._enteredSite = true;
        const _el5 = document.getElementById('s5');
        if (_el5 && window.__lenis) {
          window.__lenis.scrollTo(_el5, {
            duration: 0.55,
          });
        }
      } else if ((r === 's4' && _s4w < 0.52) || r === 's1' || r === 's2' || r === 's3') {
        this._enteredSite = false;
      }
      this.wall.visible = this.camPos.distanceTo(this.wallPos) < 2.9 && r === 's4' && _s4w < 0.75;
      if (this.wall.visible) {
        const e = Vx(i, 0.08, 0.56) * 1.15;
        this.wallMat.uniforms.uHole.value = e;
      }
      this.exploded.visible = false;
      const h = Vx(i, 0.04, 0.4);
      Object.values(this.partData).forEach((e) => {
        e.obj.position.y = e.baseY * (0.25 + h * 0.75);
      });
      this.layerGroup.visible = false;
      const d = Vx(i, 0.1, 0.55);
      this.layers.forEach((e) => {
        e.position.y = e.userData.baseY * (r === 's7' ? 1 : 0.15 + d * 0.85);
        e.material.opacity = r === 's7' ? 0 : 0.96;
      });
      this.heroTurbine.visible =
        !this.reenterOrbital && (r === 's7' || r === 's8' || (r === 's5' && i > 0.82));
      this.heroTurbine.position.copy(this.layerCenter);
      this.heroTurbine.scale.setScalar(1.35);
      this.lines.forEach((e) => {
        const { w0: t, w1: n, segs: a } = e.userData;
        const s = zx(((r === 's2' ? i : r === 's1' ? 0 : 1) - t) / (n - t));
        e.geometry.setDrawRange(0, Math.floor(a * Bx(s)) + 2);
      });
    }
    segT(e, t) {
      const n = this.ranges.find((t) => t.id === e);
      if (n) {
        return zx((t - n.start) / Math.max(0.000001, n.end - n.start));
      } else {
        return 0;
      }
    }
    projectTo(e, t, n = 0) {
      const i = t.clone().project(this.camera);
      if (i.z > 1) {
        e.style.display = 'none';
        return;
      }
      e.style.display = '';
      const r = (i.x * 0.5 + 0.5) * window.innerWidth;
      const a = (-i.y * 0.5 + 0.5) * window.innerHeight + n;
      e.style.transform = `translate(${r}px, ${a}px)`;
    }
    loop() {
      if (this.disposed) {
        return;
      }
      this.raf = requestAnimationFrame(this.loop);
      if (!this.renderer) {
        return;
      }
      const e = Math.min(this.clock.getDelta(), 0.05);
      const t = this.clock.elapsedTime;
      this.setGlobal();
      this.introT = Math.min(1, this.introT + e / 1.8);
      const n = Bx(this.introT);
      const i = new Rp(0, 2.9, 8.8);
      const r = this.raycaster;
      r.setFromCamera(this.mouse, this.camera);
      const _hitEarth = this.active === 's1' && r.intersectObject(this.earth).length > 0;
      if (this.active === 's1') {
        if (_hitEarth) {
          this.spinVel += (0.38 - this.spinVel) * e * 4;
          this.lightsU += (2.15 - this.lightsU) * e * 5;
        } else {
          this.spinVel += (0.03 - this.spinVel) * e * 3;
          this.lightsU += (1.4 - this.lightsU) * e * 4;
        }
        this.spin += this.spinVel * e;
        this.earthGroup.rotation.y = this.spin;
      } else {
        this.earthGroup.rotation.y += (0 - this.earthGroup.rotation.y) * e * 2.2;
        this.lightsU += (1.1 - this.lightsU) * e * 3;
      }
      this.earthMat.emissiveIntensity = this.lightsU;
      if (this._fl) {
        const fl = this._fl;
        const now = performance.now();
        const tgtMode = this.active === 's1' ? 1 : 0;
        fl.hoverMode += (tgtMode - fl.hoverMode) * Math.min(1, e * 4.5);
        if (this.earthMat.uniforms && this.earthMat.uniforms.uHoverMode) {
          this.earthMat.uniforms.uHoverMode.value = fl.hoverMode;
        }
        const nx = (this.mouse.x * 0.5 + 0.5) * fl.w;
        const ny = (0.5 - this.mouse.y * 0.5) * fl.h;
        if (_hitEarth) {
          const wasC = fl.reveal <= 0.01;
          if (Math.hypot(nx - fl.tx, ny - fl.ty) > 0.25) {
            fl.lastMove = now;
          }
          fl.tx = nx;
          fl.ty = ny;
          if (wasC) {
            fl.hx = nx;
            fl.hy = ny;
            fl.vx = fl.vy = 0;
            fl.trail.length = 0;
            fl.trail.push({
              x: nx,
              y: ny,
              time: now,
            });
          }
          fl.inside = true;
          fl.fadeAfter = now + 1900;
          fl.reveal += (1 - fl.reveal) * Math.min(1, e * 9);
        } else {
          if (fl.inside) {
            fl.inside = false;
            fl.fadeAfter = now + 1900;
          }
          if (now > fl.fadeAfter) {
            fl.reveal = Math.max(0, fl.reveal - e * 1.15);
          }
        }
        fl.vx += ((fl.tx - fl.hx) * 18 - fl.vx * 7.8) * e;
        fl.vy += ((fl.ty - fl.hy) * 18 - fl.vy * 7.8) * e;
        fl.hx = Math.max(0, Math.min(fl.w, fl.hx + fl.vx * e));
        fl.hy = Math.max(0, Math.min(fl.h, fl.hy + fl.vy * e));
        if (fl.reveal > 0.002) {
          const prev = fl.trail[fl.trail.length - 1];
          if (!prev) {
            fl.trail.push({
              x: fl.hx,
              y: fl.hy,
              time: now,
            });
          } else {
            const dx = fl.hx - prev.x;
            const dy = fl.hy - prev.y;
            const dist = Math.hypot(dx, dy);
            if (dist >= 1.2) {
              const stp = Math.max(1, Math.ceil(dist / 6));
              for (let k = 1; k <= stp; k++) {
                fl.trail.push({
                  x: prev.x + (dx * k) / stp,
                  y: prev.y + (dy * k) / stp,
                  time: now,
                });
              }
              while (fl.trail.length > 650) {
                fl.trail.shift();
              }
            }
          }
        }
        const ctx = fl.ctx;
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, fl.w, fl.h);
        const rad = fl.reveal * 66;
        if (rad >= 1) {
          while (fl.trail.length > 1 && now - fl.trail[0].time > 4200) {
            fl.trail.shift();
          }
          const idle = Math.max(0, now - fl.lastMove);
          const tf = Math.max(0, 1 - Math.max(0, idle - 500) / 1400);
          ctx.save();
          ctx.shadowColor = '#fff';
          ctx.shadowBlur = 18;
          if (fl.trail.length > 1 && tf > 0.01) {
            const sc = Math.max(1, Math.ceil((fl.trail.length - 1) * tf));
            const pts = fl.trail.slice(-sc - 1);
            if (pts.length > 1) {
              ctx.beginPath();
              ctx.moveTo(pts[0].x, pts[0].y);
              for (let k = 1; k < pts.length - 1; k++) {
                ctx.quadraticCurveTo(
                  pts[k].x,
                  pts[k].y,
                  (pts[k].x + pts[k + 1].x) * 0.5,
                  (pts[k].y + pts[k + 1].y) * 0.5,
                );
              }
              ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
              ctx.lineCap = 'round';
              ctx.lineJoin = 'round';
              ctx.lineWidth = rad * 2;
              ctx.strokeStyle = '#fff';
              ctx.stroke();
            }
          }
          const ph = now * 0.0028;
          ctx.beginPath();
          for (let k = 0; k <= 72; k++) {
            const a = (k / 72) * Math.PI * 2;
            const rp =
              Math.sin(a * 3 + ph) * rad * 0.032 + Math.cos(a * 5 - ph * 0.75) * rad * 0.02;
            const rr = rad + rp;
            const px = fl.hx + Math.cos(a) * rr;
            const py = fl.hy + Math.sin(a) * rr;
            if (k === 0) {
              ctx.moveTo(px, py);
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.closePath();
          ctx.fillStyle = '#fff';
          ctx.fill();
          ctx.restore();
        }
        fl.tex.needsUpdate = true;
      }
      const a =
        this.reenterOrbital || this.active === 's1'
          ? 0
          : this.active === 's2'
            ? Vx(this.localT || 0, 0.68, 1) * 0.88
            : 0.88;
      this.turbines.forEach((e) => {
        e.visible = a > 0.001;
        e.scale.setScalar(a);
      });
      if (this.active === 's3') {
        const t = 1.6 + Math.min(6, Math.abs(this.mouseVX) * 60);
        this.bladeSpeed += (t - this.bladeSpeed) * e * 4;
        this.lean += (this.mouse.x * 0.05 - this.lean) * e * 4;
        this.turbines.forEach((t) => {
          t.userData.rotor.rotation.z -= this.bladeSpeed * e;
          t.userData.lean.rotation.x = this.lean;
        });
        if (r.intersectObjects(this.turbines, true).length > 0) {
          this.hoverTurbine = this.turbineHoverIdx(r);
        } else {
          this.hoverTurbine = -1;
        }
      } else {
        this.hoverTurbine = -1;
        this.bladeSpeed += (1.4 - this.bladeSpeed) * e * 2;
      }
      if (this.active === 's5') {
        const t = r.intersectObjects(this.partMeshes, true);
        this.hoverPart = t.length ? t[0].object.userData.part : null;
        const n = this.hoverPart ? this.hoverPart.key : null;
        this.partMeshes.forEach((t) => {
          const i = t.userData.mat;
          if (!i) {
            return;
          }
          const r = t.userData.part.key === n;
          i.emissive.setHex(3718648);
          i.emissiveIntensity += ((r ? 0.55 : 0) - i.emissiveIntensity) * e * 10;
        });
        document.body.style.cursor = this.dragging ? 'grabbing' : 'grab';
      } else {
        document.body.style.cursor &&= '';
        this.hoverPart = null;
      }
      this.partMeshes.forEach((t) => {
        if (t.userData.rotor) {
          t.userData.rotor.rotation.z -= e * 0.3;
        }
      });
      const _rv = this.reduced
        ? 1
        : 1 - Math.pow(1 - Math.min(1, Math.max(0, (t - 0.12) / 2.5)), 3);
      if (this.earthMat.uniforms && this.earthMat.uniforms.uReveal) {
        this.earthMat.uniforms.uReveal.value = _rv;
      }
      if (this.rimMat.uniforms && this.rimMat.uniforms.uReveal) {
        this.rimMat.uniforms.uReveal.value = _rv;
      }
      const s = this.white;
      const _sv =
        this.active === 's1' ? 0 : this.active === 's2' ? Vx(this.localT || 0, 0, 0.22) : 1;
      this.starMat.opacity = _sv * (1 - s);
      if (this.starMesh) {
        this.starMesh.visible = this.starMat.opacity > 0.001;
      }
      this.heroMat.color.setHex(15133426).lerp(this.whiteColor, s);
      this.earthMat.opacity = 1 - s * 0.97;
      this.rimMat.uniforms.uA.value = 1 - s;
      const _n2 =
        this.active === 's2'
          ? Vx(this.localT || 0, 0.04, 0.2) * (1 - Vx(this.localT || 0, 0.78, 0.96))
          : 0;
      if (this.nodeNetGroup) {
        this.nodeNetGroup.visible = _n2 > 0.002;
      }
      this.lineMats.forEach((m) => {
        m.m.opacity = m.o * _n2 * (1 - s);
      });
      if (this._sweepL) {
        const _sw = (t * 0.22) % 1;
        this._sweepL.position.set(-10 + _sw * 24, 3.6, -4.6);
        this._sweepL.intensity = Math.sin(_sw * Math.PI) * 4.4;
      }
      (() => {
        const ec = document.getElementById('rx-energy-co');
        const oa = document.getElementById('rx-orbit-asset');
        if (ec && oa) {
          const r1 = ec.getBoundingClientRect();
          oa.querySelectorAll('.rx-oa-w').forEach((w) => {
            const r2 = w.getBoundingClientRect();
            const hit =
              r1.bottom >= r2.top - 8 &&
              r1.top <= r2.bottom + 8 &&
              r1.right >= r2.left - 8 &&
              r1.left <= r2.right + 8 &&
              r2.top < window.innerHeight &&
              r2.bottom > 0;
            w.classList.toggle('rx-outline-hit', hit);
          });
        }
      })();
      if (this.oilRigs && this.oilRigs.length) {
        (() => {
          const _sp =
            this.active === 's3' ? 1.15 + Math.min(2.2, Math.abs(this.mouseVX) * 22) : 1.05;
          this.oilRigs.forEach((rg) => {
            rg.phase += _sp * e;
            const ph = rg.phase;
            const th = Math.sin(ph) * 0.21;
            rg.beam.rotation.z = th;
            rg.crank.rotation.z = ph;
            rg.rod.position.y = Math.sin(th) * -0.55 * rg.n2raw;
            const btx = -0.16 + Math.cos(th) * 0.505;
            const bty = 0.422 + Math.sin(th) * 0.505 - 0.082;
            const px = 0.36 + Math.cos(ph) * 0.085;
            const py = -0.02 + Math.sin(ph) * 0.085;
            rg.pitman.position.set(
              rg.pPx + (btx - 0.345) * rg.n2raw,
              rg.pPy + (bty - 0.34) * rg.n2raw,
              0,
            );
            rg.pitman.rotation.z = Math.atan2(py - bty, px - btx) + Math.PI / 2;
          });
        })();
      }
      if (this.whiteEl) {
        this.whiteEl.style.opacity = s.toFixed(3);
      }
      if (this.active === 's5' || this.active === 's7' || this.active === 's8') {
        const _s8El = document.getElementById('s8');
        const _footEl = document.querySelector('[data-testid="rextag-loop-footer"]');
        const _atFooter = _footEl && _footEl.getBoundingClientRect().top < window.innerHeight * 0.92;
        const _s8Enter =
          _s8El && !_atFooter && !window.__rxRigDeleted
            ? zx(
                (window.innerHeight * 0.96 - _s8El.getBoundingClientRect().top) /
                  (window.innerHeight * 0.65),
              )
            : 0;
        const _eSmooth = Bx(_s8Enter);
        this.canvas.style.opacity = _eSmooth.toFixed(3);
        if (_s8Enter > 0.01) {
          this.heroTurbine.visible = true;
          // Lower half enters from top edge first, matching the rig falling out of #rigDisassembly
          const _enterDrop = (1 - _eSmooth) * 1.45;
          this.heroTurbine.position
            .copy(this.layerCenter)
            .addScaledVector(this.UP, _enterDrop);
          this.heroTurbine.scale.setScalar(1.35);
          // Smooth ice-like glide rotation starting from exact -0.42 seam orientation
          if (this._s8IceRot === undefined) {
            this._s8IceRot = -0.42;
            this._s8IceVel = 0.16;
          }
          if (_eSmooth > 0.35) {
            this._s8IceVel += (0.18 - this._s8IceVel) * Math.min(1, e * 1.2) + (this.mouseVX || 0) * 1.8;
            this._s8IceVel *= Math.pow(0.965, e * 60);
            this._s8IceRot += this._s8IceVel * e;
          } else {
            this._s8IceRot = -0.42;
            this._s8IceVel = 0.16;
          }
          this.heroTurbine.userData.lean.rotation.y = this._s8IceRot;
          this.tgtPos.copy(this.K.s8[0].pos).multiplyScalar(this.zoomK);
          this.tgtLook.copy(this.K.s8[0].look);
          this.tgtFov = this.K.s8[0].fov;
        } else {
          this.heroTurbine.visible = false;
          this._s8IceRot = -0.42;
          this._s8IceVel = 0.16;
        }
      } else {
        this.heroTurbine.visible = false;
        this.canvas.style.opacity = '1';
      }
      if (this.heroTurbine.visible && this.active !== 's8') {
        this.heroTurbine.userData.lean.rotation.y += e * 0.35;
      }
      const o = this.reduced ? 1 : 1 - Math.exp(-e * 5.2);
      this.camPos.lerp(this.tgtPos, o);
      this.camLook.lerp(this.tgtLook, o);
      this.fov += (this.tgtFov - this.fov) * o;
      this.camera.fov = this.fov;
      this.camera.updateProjectionMatrix();
      this.camera.position.copy(this.camPos);
      if (this.introT < 1) {
        this.camera.position.lerpVectors(i, this.camPos, n);
      }
      if (!this.reduced) {
        this.camera.position.x += Math.sin(t * 0.23) * 0.018;
        this.camera.position.y += Math.cos(t * 0.19) * 0.014;
      }
      const l = new Rp(0, 1, 0);
      let c = 0;
      if (this.reenterOrbital) {
        c = 0;
      } else if (this.active === 's3') {
        c = Bx(this.localT || 0);
      } else if (['s4', 's5', 's6', 's7'].includes(this.active)) {
        c = 1;
      } else if (this.active === 's8') {
        c = 1 - Vx(this.localT || 0, 0, 0.3);
      }
      this.camUp.lerp(l.clone().lerp(this.UP, c).normalize(), o);
      this.camera.up.copy(this.camUp);
      this.camera.lookAt(this.camLook);
      this.scene.updateMatrixWorld();
      for (const [u, h] of Object.entries(this.anchors)) {
        if (h && h.isConnected) {
          if (u === 't1' || u === 't2') {
            const e = this.turbines[u === 't1' ? 0 : 1];
            this.projectTo(h, e.localToWorld(new Rp(0, 0.6, 0)));
            h.style.display = this.hoverTurbine === (u === 't1' ? 0 : 1) ? '' : 'none';
          } else if (u === 'partLabel') {
            if (this.hoverPart && this.partData[this.hoverPart.key]) {
              const e = this.partData[this.hoverPart.key];
              this.projectTo(
                h,
                this.exploded.localToWorld(new Rp(e.side * 0.72, e.obj.position.y + 0.06, 0)),
              );
            } else {
              h.style.display = 'none';
            }
          } else if (u.startsWith('l')) {
            const e = parseInt(u.slice(1), 10);
            const t = this.layers[e];
            this.projectTo(h, t.localToWorld(new Rp(-1.85, 0.02, 0)));
          }
        }
      }
      this.stateTick += e;
      if (this.stateTick > 0.08 && this.onState) {
        this.stateTick = 0;
        this.onState({
          section: this.active,
          wind: this.active === 's3' ? this.bladeSpeed * 1.7 : 0,
          hoverTurbine: this.hoverTurbine,
          hoverPart: this.hoverPart,
          white: this.white,
          layersLit:
            this.active === 's6'
              ? [0, 1, 2, 3].map((e) => this.t * 4.2 > e + 0.15)
              : [false, false, false, false],
        });
      }
      this.renderer.render(this.scene, this.camera);
    }
    turbineHoverIdx(e) {
      for (let t = 0; t < this.turbines.length; t++) {
        if (e.intersectObject(this.turbines[t], true).length) {
          return t;
        }
      }
      return -1;
    }
    dispose() {
      this.disposed = true;
      cancelAnimationFrame(this.raf);
      window.removeEventListener('mousemove', this.onMove);
      window.removeEventListener('pointerdown', this.onDown);
      window.removeEventListener('pointermove', this.onDrag);
      window.removeEventListener('pointerup', this.onUp);
      if (this.renderer) {
        this.renderer.dispose();
      }
    }
  }
  function $x(e) {
    let { dark: t = false, size: n = 26 } = e;
    return (0, B.jsxs)('svg', {
      width: n,
      height: n,
      viewBox: '0 0 32 32',
      fill: 'none',
      'aria-hidden': 'true',
      children: [
        (0, B.jsx)('rect', {
          width: '32',
          height: '32',
          rx: '7',
          fill: t ? '#0F172A' : '#08090C',
          stroke: t ? 'rgba(15,23,42,0.2)' : 'rgba(232,236,244,0.16)',
        }),
        (0, B.jsx)('circle', {
          cx: '16',
          cy: '16',
          r: '9',
          stroke: '#F97316',
          strokeWidth: '1.7',
        }),
        (0, B.jsx)('path', {
          d: 'M7 16h18M16 7v18',
          stroke: '#38BDF8',
          strokeWidth: '1.1',
          opacity: '0.75',
        }),
        (0, B.jsx)('circle', {
          cx: '16',
          cy: '16',
          r: '2.3',
          fill: '#FBBF24',
        }),
      ],
    });
  }
  function Kx(_p) {
    let { stageWhite: t } = _p;
    const n = false;
    const [open, so] = (0, e.useState)(null);
    const [mob, sm] = (0, e.useState)(false);
    const go = (id) => {
      const el = document.getElementById(id);
      if (el && window.__lenis) {
        window.__lenis.scrollTo(el, {
          duration: 1.35,
        });
      }
      so(null);
      sm(false);
    };
    const menus = {
      SOLUTIONS: {
        tag: 'Flagship Solutions',
        items: [
          {
            l: 'Gas Siting for Data Centers',
            d: 'High-capacity gas tie-ins, substations & fiber',
            s: 's3',
          },
          {
            l: 'Solar Farm Siting',
            d: 'Substation proximity, voltage & parcel layers',
            s: 's3',
          },
          {
            l: 'Gas Infrastructure Tie-In',
            d: 'Interstate & intrastate pipeline routing',
            s: 's2',
          },
          {
            l: 'Upstream Asset Evaluation',
            d: '5M+ wells, permits & basin production',
            s: 's5',
          },
          {
            l: 'Investment & M&A Analysis',
            d: 'Ownership, A&D deals & 5M+ filings',
            s: 's7',
          },
        ],
      },
      'GIS DATA': {
        tag: '8 Core Datasets',
        items: [
          {
            l: 'Upstream Oil & Gas',
            d: '5M+ wells, acreages, directionals & production',
            s: 's5',
          },
          {
            l: 'Natural Gas & LNG',
            d: 'Pipelines, compressors, meters & storage',
            s: 's2',
          },
          {
            l: 'Crude, NGL & Refined',
            d: 'Gathering/trunk lines, refineries & terminals',
            s: 's5',
          },
          {
            l: 'Power, Renewables & Fiber',
            d: 'Substations, transmission, solar, wind & fiber',
            s: 's3',
          },
        ],
      },
      RESOURCES: {
        tag: 'Platform & Reference',
        items: [
          {
            l: 'Product Overview',
            d: 'Full Energy DataLink capabilities & formats',
            h: 'https://rextag.com/pages/product-overview',
          },
          {
            l: 'U.S. Wall Maps & Map Books',
            d: 'Printed regional & national infrastructure maps',
            h: 'https://rextag.com/collections/u-s-wall-maps',
          },
          {
            l: 'Gas Informational Postings',
            d: 'Live FERC pipeline bulletin & capacity data',
            h: 'https://rextag.com/pages/natural-gas-pipelines-informational-postings-unofficial',
          },
          {
            l: 'O&G Production Data',
            d: 'Historical well completions & basin output',
            h: 'https://rextag.com/pages/oil-gas-production',
          },
        ],
      },
    };
    const navItems = [
      {
        k: 'SOLUTIONS',
        m: 'SOLUTIONS',
      },
      {
        k: 'GIS DATA',
        m: 'GIS DATA',
      },
      {
        k: 'ENERGY DATALINK',
        s: 's7',
      },
      {
        k: 'RESOURCES',
        m: 'RESOURCES',
      },
      {
        k: 'CONTACT',
        h: 'https://rextag.com/pages/contact-us',
      },
    ];
    return (0, B.jsxs)('header', {
      'data-testid': 'main-navigation-bar',
      'data-no-drag': true,
      onMouseLeave: () => so(null),
      style: {
        backgroundColor: 'rgba(5,7,11,0.96)',
      },
      className:
        'fixed top-0 inset-x-0 z-50 border-b backdrop-blur-xl transition-colors duration-500 border-white/15 text-bone',
      children: [
        (0, B.jsxs)('div', {
          className: 'mx-auto max-w-[1600px] px-5 sm:px-8 flex items-center justify-between',
          style: {
            height: '68px',
          },
          children: [
            (0, B.jsxs)('a', {
              href: 'tel:2819389721',
              'data-testid': 'brand-logo-rextag',
              className:
                'flex items-center gap-2 shrink-0 whitespace-nowrap font-mono text-[11px] tracking-[0.18em] uppercase transition-colors ' +
                (n ? 'text-ink hover:text-slate-600' : 'text-bone/90 hover:text-white'),
              children: [
                (0, B.jsx)('span', {
                  className: 'h-1.5 w-1.5 rounded-full bg-pipe shrink-0',
                }),
                (0, B.jsx)('span', {
                  children: '(281) 938-9721',
                }),
              ],
            }),
            (0, B.jsx)('nav', {
              'aria-label': 'Primary',
              className: 'rx-nav-desktop items-center whitespace-nowrap',
              style: {
                gap: 'clamp(16px,2.2vw,36px)',
              },
              children: navItems.map((it) =>
                it.h
                  ? (0, B.jsx)(
                      'a',
                      {
                        href: it.h,
                        target: '_blank',
                        rel: 'noreferrer',
                        className:
                          'inline-flex items-center py-2 leading-none font-mono text-[11px] tracking-[0.18em] uppercase transition-colors ' +
                          (n ? 'text-slate-700 hover:text-ink' : 'text-bone/85 hover:text-white'),
                        children: it.k,
                      },
                      it.k,
                    )
                  : (0, B.jsxs)(
                      'div',
                      {
                        className: 'relative flex items-center',
                        onMouseEnter: () => (it.m ? so(it.m) : so(null)),
                        children: [
                          (0, B.jsx)('button', {
                            type: 'button',
                            onClick: () => (it.s ? go(it.s) : so(open === it.m ? null : it.m)),
                            className:
                              'inline-flex items-center py-2 leading-none font-mono text-[11px] tracking-[0.18em] uppercase transition-colors ' +
                              (open === it.m
                                ? n
                                  ? 'text-ink'
                                  : 'text-white'
                                : n
                                  ? 'text-slate-700 hover:text-ink'
                                  : 'text-bone/85 hover:text-white'),
                            children: it.k,
                          }),
                          it.m &&
                            open === it.m &&
                            (0, B.jsx)('div', {
                              style: {
                                position: 'absolute',
                                left: 0,
                                top: '100%',
                                paddingTop: '18px',
                                zIndex: 60,
                                minWidth: '340px',
                              },
                              children: (0, B.jsx)('div', {
                                style: {
                                  padding: '8px 24px 12px 24px',
                                  marginLeft: '-24px',
                                  backgroundColor: n
                                    ? 'rgba(255,255,255,0.94)'
                                    : 'rgba(5,7,11,0.92)',
                                  backdropFilter: 'blur(24px)',
                                  WebkitBackdropFilter: 'blur(24px)',
                                  borderLeft: n
                                    ? '1px solid rgba(15,23,42,0.12)'
                                    : '1px solid rgba(255,255,255,0.14)',
                                },
                                children: menus[it.m].items.map((sub, idx) =>
                                  sub.h
                                    ? (0, B.jsx)(
                                        bu.a,
                                        {
                                          href: sub.h,
                                          target: '_blank',
                                          rel: 'noreferrer',
                                          initial: {
                                            opacity: 0,
                                            y: -16,
                                          },
                                          animate: {
                                            opacity: 1,
                                            y: 0,
                                          },
                                          transition: {
                                            delay: idx * 0.085,
                                            duration: 0.34,
                                            ease: [0.16, 1, 0.3, 1],
                                          },
                                          className:
                                            'block font-display font-semibold uppercase whitespace-nowrap transition-transform duration-200 hover:translate-x-1.5 ' +
                                            (n
                                              ? 'text-ink hover:text-pipe'
                                              : 'text-bone hover:text-white'),
                                          style: {
                                            fontSize: 'clamp(1.25rem,1.85vw,1.68rem)',
                                            lineHeight: 1.15,
                                            letterSpacing: '0.02em',
                                            padding: '13px 0',
                                            borderBottom:
                                              idx < menus[it.m].items.length - 1
                                                ? n
                                                  ? '1px solid rgba(15,23,42,0.10)'
                                                  : '1px solid rgba(255,255,255,0.11)'
                                                : 'none',
                                          },
                                          children: sub.l,
                                        },
                                        sub.l,
                                      )
                                    : (0, B.jsx)(
                                        bu.button,
                                        {
                                          type: 'button',
                                          onClick: () => go(sub.s),
                                          initial: {
                                            opacity: 0,
                                            y: -16,
                                          },
                                          animate: {
                                            opacity: 1,
                                            y: 0,
                                          },
                                          transition: {
                                            delay: idx * 0.085,
                                            duration: 0.34,
                                            ease: [0.16, 1, 0.3, 1],
                                          },
                                          className:
                                            'block w-full text-left font-display font-semibold uppercase whitespace-nowrap transition-transform duration-200 hover:translate-x-1.5 ' +
                                            (n
                                              ? 'text-ink hover:text-pipe'
                                              : 'text-bone hover:text-white'),
                                          style: {
                                            fontSize: 'clamp(1.25rem,1.85vw,1.68rem)',
                                            lineHeight: 1.15,
                                            letterSpacing: '0.02em',
                                            padding: '13px 0',
                                            borderBottom:
                                              idx < menus[it.m].items.length - 1
                                                ? n
                                                  ? '1px solid rgba(15,23,42,0.10)'
                                                  : '1px solid rgba(255,255,255,0.11)'
                                                : 'none',
                                          },
                                          children: sub.l,
                                        },
                                        sub.l,
                                      ),
                                ),
                              }),
                            }),
                        ],
                      },
                      it.k,
                    ),
              ),
            }),
            (0, B.jsxs)('div', {
              className: 'flex items-center gap-3',
              children: [
                (0, B.jsxs)('a', {
                  href: 'https://rextag.com/pages/contact-us',
                  target: '_blank',
                  rel: 'noreferrer',
                  'data-testid': 'nav-cta-start-free-trial',
                  'data-no-drag': true,
                  style: {
                    borderRadius: '1px',
                    padding: '10px 22px',
                    border: n
                      ? '1px solid rgba(10,14,20,0.45)'
                      : '1px solid rgba(255,255,255,0.42)',
                  },
                  className:
                    'rx-demo-cta whitespace-nowrap font-mono text-[11px] tracking-[0.2em] uppercase text-bone',
                  children: [
                    (0, B.jsx)('div', {
                      className: 'rx-demo-cap',
                      'aria-hidden': 'true',
                    }),
                    (0, B.jsx)('span', {
                      className: 'rx-demo-lbl',
                      children: 'Book a demo',
                    }),
                  ],
                }),
                (0, B.jsx)('button', {
                  type: 'button',
                  onClick: () => sm(!mob),
                  'aria-label': 'Menu',
                  className:
                    'rx-nav-mobile font-mono text-xs tracking-[0.2em] uppercase px-2.5 py-2 border ' +
                    (n ? 'border-black/25 text-ink' : 'border-white/25 text-bone'),
                  children: mob ? '×' : 'MENU',
                }),
              ],
            }),
          ],
        }),
        mob &&
          (0, B.jsx)('div', {
            className:
              'rx-nav-mobile flex-col w-full border-t px-5 py-4 space-y-3 ' +
              (n
                ? 'bg-white/95 border-black/10 text-ink'
                : 'bg-black/95 border-white/10 text-bone'),
            children: navItems.map((it) =>
              it.h
                ? (0, B.jsx)(
                    'a',
                    {
                      href: it.h,
                      target: '_blank',
                      rel: 'noreferrer',
                      className: 'block font-mono text-[11px] tracking-[0.2em] uppercase py-1',
                      children: it.k,
                    },
                    it.k,
                  )
                : (0, B.jsx)(
                    'button',
                    {
                      type: 'button',
                      onClick: () => go(it.s || 's6'),
                      className:
                        'block w-full text-left font-mono text-[11px] tracking-[0.2em] uppercase py-1',
                      children: it.k,
                    },
                    it.k,
                  ),
            ),
          }),
      ],
    });
  }
  var Zx = n(818);
  const Qx = {
    hidden: {
      y: '115%',
    },
    show: (e) => ({
      y: '0%',
      transition: {
        delay: 1.5 + e * 0.14,
        duration: 1.05,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };
  function Jx() {
    const [rk, srk] = (0, e.useState)(0);
    (0, e.useEffect)(() => {
      const onR = () => srk((k) => k + 1);
      window.addEventListener('rx-hero-reenter', onR);
      return () => window.removeEventListener('rx-hero-reenter', onR);
    }, []);
    return (0, B.jsxs)('section', {
      id: 's1',
      'data-testid': 'rextag-scene-01',
      className: 'relative h-[135vh]',
      children: [
        (0, B.jsx)('div', {
          className: 'sticky top-0 z-[5] pointer-events-none',
          style: {
            height: 0,
            overflow: 'visible',
          },
          children: (0, B.jsx)('div', {
            className: 'h-screen w-full overflow-hidden relative',
            children: (0, B.jsx)('div', {
              className: 'absolute inset-x-0 flex justify-center text-center',
              style: {
                top: '48.5vh',
              },
              children: (0, B.jsx)('span', {
                className: 'block overflow-hidden',
                style: {
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 45%, rgba(0,0,0,0.28) 76%, rgba(0,0,0,0) 96%)',
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 45%, rgba(0,0,0,0.28) 76%, rgba(0,0,0,0) 96%)',
                },
                children: (0, B.jsx)(
                  bu.span,
                  {
                    className: 'block font-display font-semibold uppercase text-bone/85',
                    id: 'rx-energy-co',
                    style: {
                      fontSize: 'clamp(2.8rem,7.5vw,6.4rem)',
                      lineHeight: 0.88,
                      letterSpacing: '0.12em',
                    },
                    initial: {
                      opacity: 0,
                      y: rk > 0 ? -48 : 16,
                    },
                    animate: {
                      opacity: 1,
                      y: 0,
                    },
                    transition:
                      rk > 0
                        ? {
                            type: 'spring',
                            stiffness: 240,
                            damping: 20,
                            delay: 0.14,
                          }
                        : {
                            delay: 0.42,
                            duration: 0.85,
                            ease: [0.16, 1, 0.3, 1],
                          },
                    children: 'Energy company',
                  },
                  'ec-' + rk,
                ),
              }),
            }),
          }),
        }),
        (0, B.jsxs)('div', {
          className: 'sticky top-0 h-screen overflow-hidden z-20 pointer-events-none',
          children: [
            (0, B.jsx)('div', {
              className: 'mx-auto max-w-[1600px] px-5 sm:px-8 h-full relative',
              children: (0, B.jsxs)('div', {
                className: 'pt-20 sm:pt-24 text-center flex flex-col items-center',
                children: [
                  (0, B.jsx)('h1', {
                    'data-testid': 'hero-headline-masked-reveal',
                    className: 'mt-3 flex justify-center',
                    children: (0, B.jsx)(
                      bu.div,
                      {
                        initial: {
                          opacity: 0,
                          y: rk > 0 ? -56 : 14,
                        },
                        animate: {
                          opacity: 1,
                          y: 0,
                        },
                        transition:
                          rk > 0
                            ? {
                                type: 'spring',
                                stiffness: 270,
                                damping: 22,
                                delay: 0.04,
                              }
                            : {
                                delay: 0.35,
                                duration: 0.85,
                                ease: [0.16, 1, 0.3, 1],
                              },
                        children: (0, B.jsxs)('svg', {
                          viewBox: '0 0 400 90',
                          xmlns: 'http://www.w3.org/2000/svg',
                          role: 'img',
                          'aria-label': 'Rextag',
                          width: '400',
                          height: '90',
                          style: {
                            width: 'clamp(280px,34vw,490px)',
                            height: 'clamp(63px,7.65vw,110.25px)',
                            display: 'block',
                            flexShrink: 0,
                          },
                          children: [
                          (0, B.jsx)('path', {
                            d: 'M380.51,0H108.59A27.56,27.56,0,0,1,119.5,9.62H382.27c8,0,9.12,2.3,7.11,9.81L378.59,59.58c-4.14,15.41-7.83,19-24,19H107.12c-6.38,0-8.63-.76-12-5.57L80.69,52.47c-.24-.33-.57-.59-.88-1q30.33-5.78,35.7-24.95a21,21,0,0,0,.85-5.5c0-16.6-23.48-21-36.12-21H37.66q-14,0-17.77,14.08L0,88.15H15.89a18.35,18.35,0,0,0,7.48-1.7A18.25,18.25,0,0,0,33.8,74.07L47.93,21.16c1.21-4.72,4.24-7.08,9-7.08H76.28c7.73,0,11.59,2.94,11.59,8.76a14.51,14.51,0,0,1-.58,3.68Q83.92,38.76,69.68,38.78h-8.5c-5.06,0-8.27,2.55-9.66,7.65L49.8,52.88,68.69,79.66c4.19,5.94,10.89,8.49,20.66,8.49H354.57c21.32,0,27.64-5.42,33.12-25.4l10.48-39C402.93,6.09,398.85,0,380.51,0',
                            style: {
                              fill: '#F4F6FA',
                            },
                          }),
                          (0, B.jsx)('path', {
                            d: 'M141.91,27.78H158a16.38,16.38,0,0,0,3.9-.45c2.76-.67,4.34-1.79,4.75-3.39l1-3.82H131.44q-7.59,0-9.67,7.66L111,68h44.68c10.33,0,16.3,0,25.67-7.66l11.16-9.19,2.29,3.22,6.8,9.64c2.06,2.84,4.75,4,8.44,4h12.06L203.8,42.18l13.72-10.93c4.37-3.16,7.16-3.47,13.09-3.47h9.51L229.33,68H238a10.47,10.47,0,0,0,4.15-.93,9.53,9.53,0,0,0,5.59-6.73l8.73-32.59h13.49c5,0,7.94-1.27,8.64-3.84l1.08-3.82H231.52c-10.31,0-15.22-.89-25.61,7.66L169.34,57.06c-4.1,2.84-7.58,3.31-12.82,3.31H129.33l2.55-9.58A4.61,4.61,0,0,1,136.77,47H149a16.88,16.88,0,0,0,3.89-.45c2.77-.68,4.36-1.81,4.77-3.37l1-3.84H134.94L137,31.62a4.62,4.62,0,0,1,4.9-3.84',
                            style: {
                              fill: '#F4F6FA',
                            },
                          }),
                          (0, B.jsx)('path', {
                            d: 'M262.1,68c4.95,0,8.71-2,12.72-4.51l22.64-13.69,3.4,18.2h7.29q6.77,0,6.76-6.13a10.46,10.46,0,0,0-.09-1.53l-7.51-40.25H294.06c-5,0-10.07,3.67-12.72,7.66L254.43,68Zm32-36.41,3.21,17.15-15.66,1.52Z',
                            style: {
                              fill: '#F4F6FA',
                            },
                          }),
                          (0, B.jsx)('path', {
                            d: 'M333.86,43.14Q336.42,33.9,346.2,30a27.72,27.72,0,0,1,10.95-2.24c4.35.06,7.18.06,10.44,0,5.17-.06,8.08-1.33,8.74-3.84l1-3.82H358.17a59.73,59.73,0,0,0-18.72,3.15q-18,5.88-21.92,19.87L317,45a15.78,15.78,0,0,0-.53,4.2q0,10.13,10,15Q334.1,68,345.36,68h11.49a9.93,9.93,0,0,0,4.07-1,9.66,9.66,0,0,0,5.59-6.66l5.68-21.08h-8.64q-7.74,0-9.67,7.36l-2.6,9.88a4.64,4.64,0,0,1-4.91,3.84C337.14,60.37,333,56.3,333,48.1a11.3,11.3,0,0,1,.32-3.06Z',
                            style: {
                              fill: '#F4F6FA',
                            },
                          }),
                          (0, B.jsx)('path', {
                            d: 'M170.53,20.12l14,19.86,11.31-9-4.74-6.74c-2.08-2.95-4.79-4.13-8.55-4.13Z',
                            style: {
                              fill: '#E0282E',
                            },
                          }),
                        ],
                      }),
                    },
                    'logo-' + rk,
                  ),
                  }),
                  (0, B.jsx)(bu.p, {
                    initial: {
                      opacity: 0,
                      y: 12,
                    },
                    animate: {
                      opacity: 1,
                      y: 0,
                    },
                    transition: {
                      delay: 0.62,
                      duration: 0.75,
                    },
                    className:
                      'mt-4 max-w-lg mx-auto text-xs sm:text-sm leading-relaxed text-slate-300',
                    'data-testid': 'hero-subline',
                    children:
                      'GIS data, analytics and Energy DataLink for North American energy infrastructure — from wells to fiber.',
                  }),
                ],
              }),
            }),
            (0, B.jsx)(bu.div, {
              initial: {
                opacity: 0,
                y: 18,
              },
              animate: {
                opacity: 1,
                y: 0,
              },
              transition: {
                delay: 0.8,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              },
              className: 'absolute bottom-0 inset-x-0 z-20 pointer-events-none',
              children: (0, B.jsx)('div', {
                className: 'mx-auto max-w-[1600px] px-5 sm:px-8 pb-5',
                children: (0, B.jsx)('div', {
                  className: 'mask-fade-x',
                  'data-testid': 'hero-trusted-logos-marquee',
                  children: (0, B.jsx)(Zx.A, {
                    speed: 32,
                    gradient: false,
                    autoFill: true,
                    children: [
                      {
                        n: 'Phillips 66',
                        s: '/assets/logos/phillips.png',
                        h: '72px',
                      },
                      {
                        n: 'Marathon',
                        s: '/assets/logos/marathon.png',
                        h: '68px',
                      },
                      {
                        n: 'Energy Transfer',
                        s: '/assets/logos/energy_1.png',
                        h: '62px',
                      },
                      {
                        n: 'Enbridge',
                        s: '/assets/logos/embridge_1.png',
                        h: '56px',
                      },
                      {
                        n: 'Enterprise Products Partners L.P.',
                        s: '/assets/logos/enterprise.png',
                        h: '64px',
                      },
                    ].map((e) =>
                      (0, B.jsx)(
                        'img',
                        {
                          src: e.s,
                          alt: e.n,
                          draggable: false,
                          style: {
                            height: e.h,
                            width: 'auto',
                            maxWidth: '260px',
                            objectFit: 'contain',
                            marginRight: '72px',
                            display: 'block',
                            opacity: 0.96,
                            filter:
                              'grayscale(1) contrast(1.15) drop-shadow(0 2px 12px rgba(0,0,0,0.85))',
                          },
                        },
                        e.n,
                      ),
                    ),
                  }),
                }),
              }),
            }),
          ],
        }),
      ],
    });
  }
  function eS(e, t) {
    let n;
    const i = () => {
      const { currentTime: i } = t;
      const r = (i === null ? 0 : i.value) / 100;
      if (n !== r) {
        e(r);
      }
      n = r;
    };
    Fi.update(i, true);
    return () => zi(i);
  }
  const tS = new WeakMap();
  let nS;
  function iS(e) {
    let { target: t, contentRect: n, borderBoxSize: i } = e;
    var r;
    if ((r = tS.get(t)) !== null && r !== undefined) {
      r.forEach((e) => {
        e({
          target: t,
          contentSize: n,
          get size() {
            return (function (e, t) {
              if (t) {
                const { inlineSize: e, blockSize: n } = t[0];
                return {
                  width: e,
                  height: n,
                };
              }
              if (e instanceof SVGElement && 'getBBox' in e) {
                return e.getBBox();
              } else {
                return {
                  width: e.offsetWidth,
                  height: e.offsetHeight,
                };
              }
            })(t, i);
          },
        });
      });
    }
  }
  function rS(e) {
    e.forEach(iS);
  }
  function aS(e, t) {
    if (!nS) {
      if (typeof ResizeObserver !== 'undefined') {
        nS = new ResizeObserver(rS);
      }
    }
    const n = yi(e);
    n.forEach((e) => {
      let n = tS.get(e);
      if (!n) {
        n = new Set();
        tS.set(e, n);
      }
      n.add(t);
      if (nS !== null && nS !== undefined) {
        nS.observe(e);
      }
    });
    return () => {
      n.forEach((e) => {
        const n = tS.get(e);
        if (n !== null && n !== undefined) {
          n.delete(t);
        }
        if (!n?.size && nS !== null && nS !== undefined) {
          nS.unobserve(e);
        }
      });
    };
  }
  const sS = new Set();
  let oS;
  function lS(e) {
    sS.add(e);
    if (!oS) {
      oS = () => {
        const e = {
          width: window.innerWidth,
          height: window.innerHeight,
        };
        const t = {
          target: window,
          size: e,
          contentSize: e,
        };
        sS.forEach((e) => e(t));
      };
      window.addEventListener('resize', oS);
    }
    return () => {
      sS.delete(e);
      if (!sS.size && oS) {
        oS = undefined;
      }
    };
  }
  const cS = {
    x: {
      length: 'Width',
      position: 'Left',
    },
    y: {
      length: 'Height',
      position: 'Top',
    },
  };
  function uS(e, t, n, i) {
    const r = n[t];
    const { length: a, position: s } = cS[t];
    const o = r.current;
    const l = n.time;
    r.current = e[`scroll${s}`];
    r.scrollLength = e[`scroll${a}`] - e[`client${a}`];
    r.offset.length = 0;
    r.offset[0] = 0;
    r.offset[1] = r.scrollLength;
    r.progress = ui(0, r.scrollLength, r.current);
    const c = i - l;
    r.velocity = c > 50 ? 0 : Yi(r.current - o, c);
  }
  const hS = {
    start: 0,
    center: 0.5,
    end: 1,
  };
  function dS(e, t, n = 0) {
    let i = 0;
    if (e in hS) {
      e = hS[e];
    }
    if (typeof e === 'string') {
      const t = parseFloat(e);
      if (e.endsWith('px')) {
        i = t;
      } else if (e.endsWith('%')) {
        e = t / 100;
      } else if (e.endsWith('vw')) {
        i = (t / 100) * document.documentElement.clientWidth;
      } else if (e.endsWith('vh')) {
        i = (t / 100) * document.documentElement.clientHeight;
      } else {
        e = t;
      }
    }
    if (typeof e === 'number') {
      i = t * e;
    }
    return n + i;
  }
  const pS = [0, 0];
  function fS(e, t, n, i) {
    let r = Array.isArray(e) ? e : pS;
    let a = 0;
    let s = 0;
    if (typeof e === 'number') {
      r = [e, e];
    } else if (typeof e === 'string') {
      r = (e = e.trim()).includes(' ') ? e.split(' ') : [e, hS[e] ? e : '0'];
    }
    a = dS(r[0], n, i);
    s = dS(r[1], t);
    return a - s;
  }
  const mS = {
    Enter: [
      [0, 1],
      [1, 1],
    ],
    Exit: [
      [0, 0],
      [1, 0],
    ],
    Any: [
      [1, 0],
      [0, 1],
    ],
    All: [
      [0, 0],
      [1, 1],
    ],
  };
  const gS = {
    x: 0,
    y: 0,
  };
  function vS(e, t, n) {
    const { offset: i = mS.All } = n;
    const { target: r = e, axis: a = 'y' } = n;
    const s = a === 'y' ? 'height' : 'width';
    const o =
      r !== e
        ? (function (e, t) {
            const n = {
              x: 0,
              y: 0,
            };
            let i = e;
            while (i && i !== t) {
              if (i instanceof HTMLElement) {
                n.x += i.offsetLeft;
                n.y += i.offsetTop;
                i = i.offsetParent;
              } else if (i.tagName === 'svg') {
                const e = i.getBoundingClientRect();
                i = i.parentElement;
                const t = i.getBoundingClientRect();
                n.x += e.left - t.left;
                n.y += e.top - t.top;
              } else {
                if (!(i instanceof SVGGraphicsElement)) {
                  break;
                }
                {
                  const { x: e, y: t } = i.getBBox();
                  n.x += e;
                  n.y += t;
                  let r = null;
                  let a = i.parentNode;
                  while (!r) {
                    if (a.tagName === 'svg') {
                      r = a;
                    }
                    a = i.parentNode;
                  }
                  i = r;
                }
              }
            }
            return n;
          })(r, e)
        : gS;
    const l =
      r === e
        ? {
            width: e.scrollWidth,
            height: e.scrollHeight,
          }
        : (function (e) {
            if ('getBBox' in e && e.tagName !== 'svg') {
              return e.getBBox();
            } else {
              return {
                width: e.clientWidth,
                height: e.clientHeight,
              };
            }
          })(r);
    const c = {
      width: e.clientWidth,
      height: e.clientHeight,
    };
    t[a].offset.length = 0;
    let u = !t[a].interpolate;
    const h = i.length;
    for (let d = 0; d < h; d++) {
      const e = fS(i[d], c[s], l[s], o[a]);
      if (!u && e !== t[a].interpolatorOffsets[d]) {
        u = true;
      }
      t[a].offset[d] = e;
    }
    if (u) {
      t[a].interpolate = gs(t[a].offset, ys(i), {
        clamp: false,
      });
      t[a].interpolatorOffsets = [...t[a].offset];
    }
    t[a].progress = yr(0, 1, t[a].interpolate(t[a].current));
  }
  function yS(e, t, n, i = {}) {
    return {
      measure: () =>
        (function (e, t = e, n) {
          n.x.targetOffset = 0;
          n.y.targetOffset = 0;
          if (t !== e) {
            let i = t;
            while (i && i !== e) {
              n.x.targetOffset += i.offsetLeft;
              n.y.targetOffset += i.offsetTop;
              i = i.offsetParent;
            }
          }
          n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth;
          n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight;
          n.x.containerLength = e.clientWidth;
          n.y.containerLength = e.clientHeight;
        })(e, i.target, n),
      update: (t) => {
        (function (e, t, n) {
          uS(e, 'x', t, n);
          uS(e, 'y', t, n);
          t.time = n;
        })(e, n, t);
        if (i.offset || i.target) {
          vS(e, n, i);
        }
      },
      notify: () => t(n),
    };
  }
  const _S = new WeakMap();
  const xS = new WeakMap();
  const SS = new WeakMap();
  const bS = (e) => (e === document.documentElement ? window : e);
  function wS(e, { container: t = document.documentElement, ...n } = {}) {
    let i = SS.get(t);
    if (!i) {
      i = new Set();
      SS.set(t, i);
    }
    const r = yS(
      t,
      e,
      {
        time: 0,
        x: {
          current: 0,
          offset: [],
          progress: 0,
          scrollLength: 0,
          targetOffset: 0,
          targetLength: 0,
          containerLength: 0,
          velocity: 0,
        },
        y: {
          current: 0,
          offset: [],
          progress: 0,
          scrollLength: 0,
          targetOffset: 0,
          targetLength: 0,
          containerLength: 0,
          velocity: 0,
        },
      },
      n,
    );
    i.add(r);
    if (!_S.has(t)) {
      const e = () => {
        for (const e of i) {
          e.measure();
        }
      };
      const n = () => {
        for (const e of i) {
          e.update(Bi.timestamp);
        }
      };
      const r = () => {
        for (const e of i) {
          e.notify();
        }
      };
      const o = () => {
        Fi.read(e, false, true);
        Fi.read(n, false, true);
        Fi.update(r, false, true);
      };
      _S.set(t, o);
      const l = bS(t);
      window.addEventListener('resize', o, {
        passive: true,
      });
      if (t !== document.documentElement) {
        xS.set(t, ((s = o), typeof (a = t) === 'function' ? lS(a) : aS(a, s)));
      }
      l.addEventListener('scroll', o, {
        passive: true,
      });
    }
    var a;
    var s;
    const o = _S.get(t);
    Fi.read(o, false, true);
    return () => {
      var e;
      zi(o);
      const n = SS.get(t);
      if (!n) {
        return;
      }
      n.delete(r);
      if (n.size) {
        return;
      }
      const i = _S.get(t);
      _S.delete(t);
      if (i) {
        bS(t).removeEventListener('scroll', i);
        if ((e = xS.get(t)) !== null && e !== undefined) {
          e();
        }
        window.removeEventListener('resize', i);
      }
    };
  }
  const MS = new Map();
  function ES({ source: e, container: t = document.documentElement, axis: n = 'y' } = {}) {
    if (e) {
      t = e;
    }
    if (!MS.has(t)) {
      MS.set(t, {});
    }
    const i = MS.get(t);
    i[n] ||= $n()
      ? new ScrollTimeline({
          source: t,
          axis: n,
        })
      : (function (e) {
          let { source: t, container: n, axis: i = 'y' } = e;
          if (t) {
            n = t;
          }
          const r = {
            value: 0,
          };
          const a = wS(
            (e) => {
              r.value = e[i].progress * 100;
            },
            {
              container: n,
              axis: i,
            },
          );
          return {
            currentTime: r,
            cancel: a,
          };
        })({
          source: t,
          axis: n,
        });
    return i[n];
  }
  function TS(e) {
    return e && (e.target || e.offset);
  }
  function AS(e, { axis: t = 'y', ...n } = {}) {
    const i = {
      axis: t,
      ...n,
    };
    if (typeof e === 'function') {
      return (function (e, t) {
        if (
          (function (e) {
            return e.length === 2;
          })(e) ||
          TS(t)
        ) {
          return wS((n) => {
            e(n[t.axis].progress, n);
          }, t);
        } else {
          return eS(e, ES(t));
        }
      })(e, i);
    } else {
      return (function (e, t) {
        e.flatten();
        if (TS(t)) {
          e.pause();
          return wS((n) => {
            e.time = e.duration * n[t.axis].progress;
          }, t);
        }
        {
          const n = ES(t);
          if (e.attachTimeline) {
            return e.attachTimeline(n, (e) => {
              e.pause();
              return eS((t) => {
                e.time = e.duration * t;
              }, n);
            });
          } else {
            return Ci;
          }
        }
      })(e, i);
    }
  }
  function RS(e, t) {
    ya(
      Boolean(!t || t.current),
      `You have defined a ${e} options but the provided ref is not yet hydrated, probably because it's defined higher up the tree. Try calling useScroll() in the same component as the ref, or setting its \`layoutEffect: false\` option.`,
    );
  }
  const CS = () => ({
    scrollX: Zi(0),
    scrollY: Zi(0),
    scrollXProgress: Zi(0),
    scrollYProgress: Zi(0),
  });
  function PS({ container: t, target: n, layoutEffect: i = true, ...r } = {}) {
    const a = Mn(CS);
    (i ? Nc : e.useEffect)(() => {
      RS('target', n);
      RS('container', t);
      return AS(
        (e, t) => {
          let { x: n, y: i } = t;
          a.scrollX.set(n.current);
          a.scrollXProgress.set(n.progress);
          a.scrollY.set(i.current);
          a.scrollYProgress.set(i.progress);
        },
        {
          ...r,
          container: t?.current || undefined,
          target: n?.current || undefined,
        },
      );
    }, [t, n, JSON.stringify(r.offset)]);
    return a;
  }
  function LS(t, n) {
    const i = (function (t) {
      const n = Mn(() => Zi(t));
      const { isStatic: i } = (0, e.useContext)(_n);
      if (i) {
        const [, i] = (0, e.useState)(t);
        (0, e.useEffect)(() => n.on('change', i), []);
      }
      return n;
    })(n());
    const r = () => i.set(n());
    r();
    Nc(() => {
      const e = () => Fi.preRender(r, false, true);
      const n = t.map((t) => t.on('change', e));
      return () => {
        n.forEach((e) => e());
        zi(r);
      };
    });
    return i;
  }
  function NS(e, t, n, i) {
    if (typeof e === 'function') {
      return (function (e) {
        $i.current = [];
        e();
        const t = LS($i.current, e);
        $i.current = undefined;
        return t;
      })(e);
    }
    const r =
      typeof t === 'function'
        ? t
        : (function () {
            const e = !Array.isArray(arguments.length <= 0 ? undefined : arguments[0]);
            const t = e ? 0 : -1;
            const n = 0 + t < 0 || arguments.length <= 0 + t ? undefined : arguments[0 + t];
            const i = 2 + t < 0 || arguments.length <= 2 + t ? undefined : arguments[2 + t];
            const r = 3 + t < 0 || arguments.length <= 3 + t ? undefined : arguments[3 + t];
            const a = gs(1 + t < 0 || arguments.length <= 1 + t ? undefined : arguments[1 + t], i, {
              mixer:
                ((s = i[0]), ((e) => e && typeof e === 'object' && e.mix)(s) ? s.mix : undefined),
              ...r,
            });
            var s;
            if (e) {
              return a(n);
            } else {
              return a;
            }
          })(t, n, i);
    if (Array.isArray(e)) {
      return DS(e, r);
    } else {
      return DS([e], (e) => {
        let [t] = e;
        return r(t);
      });
    }
  }
  function DS(e, t) {
    const n = Mn(() => []);
    return LS(e, () => {
      n.length = 0;
      const i = e.length;
      for (let t = 0; t < i; t++) {
        n[t] = e[t].get();
      }
      return t(n);
    });
  }
  function IS(t) {
    let { innerRef: n } = t;
    const { scrollYProgress: i } = PS({
      target: n,
      offset: ['start start', 'end end'],
    });
    const r = NS(i, [0, 0.08, 0.82, 0.95], [0, 1, 1, 0]);
    const [a, s] = (0, e.useState)('35,000');
    var o;
    var l;
    var c;
    o = i;
    l = 'change';
    c = (e) => {
      const t = Math.pow(35000 / 150, 1 - e) * 150;
      var n;
      s(((n = t), Math.round(n).toLocaleString('en-US')));
    };
    (0, e.useInsertionEffect)(() => o.on(l, c), [o, l, c]);
    return (0, B.jsx)('section', {
      id: 's2',
      ref: n,
      'data-testid': 'scene-02-drone-descent',
      className: 'relative h-[260vh]',
      children: (0, B.jsx)('div', {
        className: 'sticky top-0 h-screen overflow-hidden z-20 pointer-events-none',
        children: (0, B.jsxs)(bu.div, {
          style: {
            opacity: r,
          },
          className: 'mx-auto max-w-[1600px] px-5 sm:px-8 h-full relative',
          children: [
            (0, B.jsxs)('div', {
              className: 'pt-24 sm:pt-28 max-w-xl',
              children: [
                (0, B.jsx)('p', {
                  className:
                    'font-mono text-[10px] sm:text-xs tracking-[0.34em] text-mute uppercase',
                  children: '02 · Continental Corridors',
                }),
                (0, B.jsxs)('h2', {
                  id: 'rx-orbit-asset',
                  className:
                    'mt-4 font-display font-semibold uppercase leading-[0.95] text-[clamp(2.4rem,5.5vw,4.8rem)] text-bone',
                  children: [
                    (0, B.jsx)('span', {
                      className: 'rx-oa-w inline-block',
                      children: 'From',
                    }),
                    ' ',
                    (0, B.jsx)('span', {
                      className: 'rx-oa-w inline-block',
                      children: 'orbit',
                    }),
                    (0, B.jsx)('br', {}),
                    (0, B.jsx)('span', {
                      className: 'rx-oa-w inline-block',
                      children: 'to',
                    }),
                    ' ',
                    (0, B.jsx)('span', {
                      className: 'rx-oa-w inline-block',
                      children: 'asset.',
                    }),
                  ],
                }),
                (0, B.jsx)('p', {
                  className: 'mt-4 text-sm text-slate-300 max-w-sm leading-relaxed',
                  children:
                    'Pipelines and power lines draw on as leading lines — every route field-verified across Permian, Appalachian & Gulf Coast basins.',
                }),
                (0, B.jsx)(function () {
                  const [c, sc] = (0, e.useState)(null);
                  const cs = [
                    {
                      k: 'Natural Gas',
                      d: 'Interstate & intrastate pipelines, meter & pricing points, compressor stations, processing plants, storage & LNG terminals.',
                    },
                    {
                      k: 'Crude & NGL',
                      d: 'Gathering & trunk crude pipelines, NGL/LPG/HVL lines, fractionators, refineries, pump stations & rail/truck terminals.',
                    },
                    {
                      k: 'Electric Grid',
                      d: 'High-voltage transmission lines, substations, power plants, renewable generation & fiber-optic corridors.',
                    },
                  ];
                  return (0, B.jsxs)('div', {
                    className: 'mt-5 pointer-events-auto max-w-md',
                    'data-no-drag': true,
                    children: [
                      (0, B.jsx)('div', {
                        className: 'flex flex-wrap gap-2',
                        children: cs.map((x) =>
                          (0, B.jsx)(
                            'button',
                            {
                              type: 'button',
                              onClick: () => sc(c && c.k === x.k ? null : x),
                              className:
                                'rx-pill rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase ' +
                                (c && c.k === x.k
                                  ? 'border-pipe bg-black/75 text-bone'
                                  : 'border-white/15 bg-black/45 text-mute hover:text-bone'),
                              children: x.k,
                            },
                            x.k,
                          ),
                        ),
                      }),
                      c &&
                        (0, B.jsx)('p', {
                          className:
                            'mt-2.5 rounded-md border border-white/12 bg-black/75 backdrop-blur-md px-3.5 py-2.5 text-xs leading-relaxed text-slate-300',
                          children: c.d,
                        }),
                    ],
                  });
                }, {}),
              ],
            }),
            (0, B.jsxs)('div', {
              className:
                'absolute right-5 sm:right-8 bottom-8 font-mono text-[10px] sm:text-xs tracking-[0.2em] text-mute uppercase text-right',
              'data-testid': 'descent-telemetry-hud',
              children: [
                (0, B.jsxs)('p', {
                  className: 'tabular text-bone/90 text-sm sm:text-base',
                  'data-testid': 'descent-altitude-readout',
                  children: ['ALT ', a, ' KM'],
                }),
                (0, B.jsx)('p', {
                  className: 'mt-1 tabular',
                  children: 'LAT 38.9° N · LON 98.5° W',
                }),
                (0, B.jsx)('p', {
                  className: 'mt-1',
                  children: 'TARGET · NORTH AMERICA',
                }),
              ],
            }),
          ],
        }),
      }),
    });
  }
  function US(e) {
    let { innerRef: t } = e;
    const { scrollYProgress: n } = PS({
      target: t,
      offset: ['start start', 'end end'],
    });
    const i = NS(n, [0, 0.07, 0.9, 0.99], [0, 1, 1, 0]);
    return (0, B.jsxs)('section', {
      id: 's3',
      ref: t,
      'data-testid': 'scene-03-wind-farm',
      className: 'relative h-[220vh]',
      children: [
        (0, B.jsxs)(bu.div, {
          style: {
            opacity: i,
            zIndex: 5,
          },
          className: 'sticky top-0 h-screen overflow-hidden pointer-events-none',
          children: [
            (0, B.jsxs)('h2', {
              className: 'absolute font-display font-semibold uppercase text-bone/95',
              style: {
                top: '26%',
                left: '6%',
                lineHeight: 0.9,
                fontSize: 'clamp(2.3rem,6.8vw,6.4rem)',
              },
              children: [
                (0, B.jsx)('span', {
                  style: {
                    color: 'transparent',
                    WebkitTextStroke: '1.6px rgba(244,246,248,0.92)',
                  },
                  children: 'Oil',
                }),
                ', Gas',
                (0, B.jsx)('br', {}),
                '&',
              ],
            }),
            (0, B.jsx)('h2', {
              className: 'absolute font-display font-semibold uppercase text-bone/95 text-right',
              style: {
                top: '39%',
                right: '6%',
                lineHeight: 0.9,
                fontSize: 'clamp(2.3rem,6.8vw,6.4rem)',
              },
              children: 'Data',
            }),
          ],
        }),
        (0, B.jsx)('div', {
          className: 'sticky top-0 pointer-events-none',
          style: {
            height: 0,
            overflow: 'visible',
            zIndex: 15,
            marginTop: '-100vh',
          },
          children: (0, B.jsxs)(bu.div, {
            style: {
              opacity: i,
            },
            className: 'relative h-screen overflow-hidden',
            children: [
              (0, B.jsx)('h2', {
                className: 'absolute font-display font-semibold uppercase text-right',
                style: {
                  top: '52%',
                  right: '6%',
                  lineHeight: 0.9,
                  fontSize: 'clamp(2.3rem,6.8vw,6.4rem)',
                  color: 'transparent',
                  WebkitTextStroke: '1.8px rgba(244,246,248,0.94)',
                  filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.75))',
                },
                children: 'Siting',
              }),
            ],
          }),
        }),
      ],
    });
  }
  function OS(r) {
    let { active: t, wind: n, tagRef: i } = r;
    const [op, so] = (0, e.useState)(false);
    const [tb, st] = (0, e.useState)(0);
    const tabs = [
      {
        k: 'Solar Siting',
        h: 'Solar Farm Siting',
        p: 'Locate nearest electric substations, verify transmission line voltage, parcel ownership, and environmental layers (wetlands, floodways, elevation) before breaking ground.',
      },
      {
        k: 'Data Centers',
        h: 'Gas Siting for Data Centers',
        p: 'Identify high-capacity natural gas pipelines, meter points, compressor stations, and adjacent high-voltage substations + fiber corridors for AI & hyperscale power campuses.',
      },
      {
        k: 'Grid & Storage',
        h: 'Full Power & Renewables Layer',
        p: 'Tracks wind turbines, solar farms, battery energy storage, geothermal, hydrogen plants, RNG/methane landfills, ethanol/biodiesel biorefineries & power analytics.',
      },
    ];
    return (0, B.jsx)('div', {
      className: 'fixed inset-0 z-20 pointer-events-none',
      children: (0, B.jsxs)(bu.div, {
        animate: {
          opacity: t ? 1 : 0,
        },
        transition: {
          duration: 0.45,
        },
        className: 'absolute inset-0',
        children: [
          (0, B.jsxs)('div', {
            className:
              'absolute left-5 sm:left-8 bottom-8 font-mono text-[10px] sm:text-xs tracking-[0.2em] text-mute uppercase',
            children: [
              (0, B.jsxs)('p', {
                className: 'text-bone/90',
                'data-testid': 'wind-gauge-readout',
                children: ['WIND ', n.toFixed(1), ' M/S'],
              }),
              (0, B.jsx)('p', {
                className: 'mt-1',
                children: 'Move your cursor — the wind responds',
              }),
            ],
          }),
          t &&
            (0, B.jsxs)('div', {
              className: 'absolute right-5 sm:right-8 bottom-8 pointer-events-auto',
              'data-no-drag': true,
              children: [
                !op
                  ? (0, B.jsx)('button', {
                      type: 'button',
                      onClick: () => so(true),
                      className:
                        'rx-pill rounded-full border border-white/20 bg-black/65 backdrop-blur-md px-4 py-2 font-mono text-[10px] tracking-[0.2em] uppercase text-bone hover:border-white/50',
                      children: 'Inspect Power Dataset →',
                    })
                  : (0, B.jsxs)('div', {
                      className:
                        'w-[320px] sm:w-[360px] rounded-xl border border-white/15 bg-black/85 backdrop-blur-xl p-5 text-left shadow-2xl',
                      children: [
                        (0, B.jsxs)('div', {
                          className: 'flex items-center justify-between',
                          children: [
                            (0, B.jsx)('span', {
                              className:
                                'font-mono text-[10px] tracking-[0.26em] text-pipe uppercase',
                              children: 'Power & Renewables',
                            }),
                            (0, B.jsx)('button', {
                              type: 'button',
                              onClick: () => so(false),
                              className: 'font-mono text-xs text-mute hover:text-bone',
                              children: 'Close ×',
                            }),
                          ],
                        }),
                        (0, B.jsx)('div', {
                          className: 'mt-3 flex gap-1.5',
                          children: tabs.map((x, idx) =>
                            (0, B.jsx)(
                              'button',
                              {
                                type: 'button',
                                onClick: () => st(idx),
                                className:
                                  'rx-pill rounded-md px-2.5 py-1.5 font-mono text-[9px] tracking-[0.16em] uppercase ' +
                                  (tb === idx
                                    ? 'bg-bone text-ink'
                                    : 'border border-white/12 text-mute hover:text-bone'),
                                children: x.k,
                              },
                              x.k,
                            ),
                          ),
                        }),
                        (0, B.jsx)('p', {
                          className: 'mt-3.5 text-sm font-medium text-bone',
                          children: tabs[tb].h,
                        }),
                        (0, B.jsx)('p', {
                          className: 'mt-1.5 text-xs leading-relaxed text-slate-300',
                          children: tabs[tb].p,
                        }),
                      ],
                    }),
              ],
            }),
        ],
      }),
    });
  }
  function kS(_p) {
    let { innerRef: t } = _p;
    const { scrollYProgress: n } = PS({
      target: t,
      offset: ['start start', 'end end'],
    });
    const i = NS(n, [0, 0.12, 0.55, 0.8], [0, 1, 1, 0]);
    const r = NS(n, [0, 0.8], [1, 1.18]);
    return (0, B.jsxs)('section', {
      id: 's4',
      ref: t,
      'data-testid': 'scene-04-zoom-through',
      className: 'relative h-[180vh]',
      children: [
        (0, B.jsx)('div', {
          className: 'sticky top-0 h-screen overflow-hidden pointer-events-none',
          style: {
            zIndex: 5,
          },
          children: (0, B.jsxs)(bu.div, {
            style: {
              opacity: i,
              scale: r,
            },
            className: 'h-full flex flex-col items-center justify-center text-center px-6',
            children: [
              (0, B.jsx)('p', {
                className: 'font-mono text-[10px] sm:text-xs tracking-[0.34em] text-mute uppercase',
                style: {
                  visibility: 'hidden',
                },
                children: '04 · Basin Drill-Down',
              }),
              (0, B.jsxs)('h2', {
                className:
                  'mt-4 font-display font-semibold uppercase leading-[0.95] text-[clamp(2.6rem,7vw,6.5rem)] text-bone',
                children: [
                  (0, B.jsx)('span', {
                    style: {
                      visibility: 'hidden',
                    },
                    children: 'Through ',
                  }),
                  'the',
                  (0, B.jsx)('span', {
                    style: {
                      visibility: 'hidden',
                    },
                    children: ' hull.',
                  }),
                  (0, B.jsx)('br', {}),
                  (0, B.jsx)('span', {
                    style: {
                      visibility: 'hidden',
                    },
                    children: 'No ',
                  }),
                  'cuts.',
                ],
              }),
            ],
          }),
        }),
        (0, B.jsx)('div', {
          className: 'sticky top-0 pointer-events-none',
          style: {
            height: 0,
            overflow: 'visible',
            zIndex: 20,
            marginTop: '-100vh',
          },
          children: (0, B.jsx)('div', {
            className: 'relative h-screen overflow-hidden',
            children: (0, B.jsxs)(bu.div, {
              style: {
                opacity: i,
                scale: r,
              },
              className: 'h-full flex flex-col items-center justify-center text-center px-6',
              children: [
                (0, B.jsx)('p', {
                  className:
                    'font-mono text-[10px] sm:text-xs tracking-[0.34em] text-mute uppercase',
                  children: '04 · Basin Drill-Down',
                }),
                (0, B.jsxs)('h2', {
                  className:
                    'mt-4 font-display font-semibold uppercase leading-[0.95] text-[clamp(2.6rem,7vw,6.5rem)] text-bone',
                  children: [
                    'Through ',
                    (0, B.jsx)('span', {
                      style: {
                        visibility: 'hidden',
                      },
                      children: 'the',
                    }),
                    ' hull.',
                    (0, B.jsx)('br', {}),
                    'No ',
                    (0, B.jsx)('span', {
                      style: {
                        visibility: 'hidden',
                      },
                      children: 'cuts.',
                    }),
                  ],
                }),
              ],
            }),
          }),
        }),
      ],
    });
  }
  const FS = [
    ['Owner', 'Permian Basin E&P'],
    ['Operator', 'Rextag Verified'],
    ['Status', 'Producing'],
    ['Output', '1,450 BOE/D'],
    ['Basin', 'Permian · TX'],
  ];
  function zS(e) {
    let { innerRef: t, part: n, partLabelRef: i } = e;
    const { scrollYProgress: r } = PS({
      target: t,
      offset: ['start start', 'end end'],
    });
    const a = NS(r, [0, 0.08, 0.9, 0.99], [0, 1, 1, 0]);
    return (0, B.jsx)('section', {
      id: 's5',
      ref: t,
      'data-testid': 'scene-05-dissection',
      className: 'relative h-[240vh]',
      children: (0, B.jsx)('div', {
        'data-testid': 'dissection-interactive-drag-rotator',
        className: 'sticky top-0 h-screen overflow-hidden z-20 pointer-events-none',
        children: (0, B.jsxs)(bu.div, {
          style: {
            opacity: a,
          },
          className: 'mx-auto max-w-[1600px] px-5 sm:px-8 h-full relative',
          children: [
            (0, B.jsxs)('div', {
              className: 'pt-24 sm:pt-28 max-w-md',
              children: [
                (0, B.jsx)('p', {
                  className:
                    'font-mono text-[10px] sm:text-xs tracking-[0.34em] text-mute uppercase',
                  children: '05 · Asset Telemetry',
                }),
                (0, B.jsxs)('h2', {
                  className:
                    'mt-4 font-display font-semibold uppercase leading-[0.95] text-[clamp(2.2rem,4.6vw,4.2rem)] text-bone',
                  children: ['Every part,', (0, B.jsx)('br', {}), 'accounted for.'],
                }),
                (0, B.jsx)('p', {
                  className:
                    'mt-4 font-mono text-[10px] sm:text-xs tracking-[0.2em] text-mute uppercase',
                  children: 'Drag to rotate · Hover a part',
                }),
              ],
            }),
            (0, B.jsxs)('div', {
              'data-testid': 'dissection-part-callout-hud',
              className:
                'absolute right-5 sm:right-8 top-1/2 -translate-y-1/2 w-[270px] rounded-lg border border-white/12 bg-black/65 backdrop-blur-md p-5 pointer-events-auto',
              'data-no-drag': true,
              children: [
                (0, B.jsx)('p', {
                  className: 'font-mono text-[10px] tracking-[0.3em] text-pipe uppercase',
                  children: n ? n.label : 'Assembly',
                }),
                (0, B.jsx)('div', {
                  className: 'hairline my-3.5',
                }),
                (0, B.jsx)('dl', {
                  className: 'space-y-2.5',
                  children: FS.map((e) => {
                    let [t, n] = e;
                    return (0, B.jsxs)(
                      'div',
                      {
                        className: 'flex items-baseline justify-between gap-3',
                        children: [
                          (0, B.jsx)('dt', {
                            className: 'font-mono text-[10px] tracking-[0.2em] text-mute uppercase',
                            children: t,
                          }),
                          (0, B.jsx)('dd', {
                            className: 'text-xs text-bone tabular text-right',
                            children: n,
                          }),
                        ],
                      },
                      t,
                    );
                  }),
                }),
                (0, B.jsx)('div', {
                  className: 'hairline my-3.5',
                }),
                (0, B.jsxs)('details', {
                  className: 'rx-details',
                  children: [
                    (0, B.jsx)('summary', {
                      className: 'font-mono text-[10px] tracking-[0.18em] text-bone uppercase',
                      children: 'Linked Intelligence (3)',
                    }),
                    (0, B.jsxs)('div', {
                      className: 'mt-2.5 space-y-2 text-[11px] leading-relaxed text-slate-300',
                      children: [
                        (0, B.jsx)('p', {
                          children: '• Parcel Owners’ Data: Verified land & right-of-way overlay',
                        }),
                        (0, B.jsx)('p', {
                          children:
                            '• Energy Library: 5M+ permits, investor decks & annual reports',
                        }),
                        (0, B.jsx)('p', {
                          children: '• Corporate & A&D: Searchable ownership & acquisition history',
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, B.jsx)('div', {
              ref: i,
              'data-testid': 'dissection-part-anchor-label',
              className: 'absolute top-0 left-0 hidden',
              children: (0, B.jsx)('div', {
                className:
                  '-translate-x-1/2 -translate-y-[140%] font-mono text-[10px] tracking-[0.24em] text-rim uppercase whitespace-nowrap',
                children: n ? n.label : '',
              }),
            }),
          ],
        }),
      }),
    });
  }
  function BS(e, t) {
    if (ps(e)) {
      return e[
        ((e, t, n) => {
          const i = t - e;
          return ((((n - e) % i) + i) % i) + e;
        })(0, e.length, t)
      ];
    } else {
      return e;
    }
  }
  function VS(e) {
    return typeof e === 'object' && !Array.isArray(e);
  }
  function HS(e, t, n, i) {
    if (typeof e === 'string' && VS(t)) {
      return yi(e, n, i);
    } else if (e instanceof NodeList) {
      return Array.from(e);
    } else if (Array.isArray(e)) {
      return e;
    } else {
      return [e];
    }
  }
  function GS(e, t, n) {
    return e * (t + 1);
  }
  function WS(e, t, n, i) {
    if (typeof t === 'number') {
      return t;
    } else if (t.startsWith('-') || t.startsWith('+')) {
      return Math.max(0, e + parseFloat(t));
    } else if (t === '<') {
      return n;
    } else {
      return i.get(t) ?? e;
    }
  }
  function jS(e, t, n, i, r, a) {
    (function (e, t, n) {
      for (let i = 0; i < e.length; i++) {
        const r = e[i];
        if (r.at > t && r.at < n) {
          Xi(e, r);
          i--;
        }
      }
    })(e, r, a);
    for (let s = 0; s < t.length; s++) {
      e.push({
        value: t[s],
        at: ka(r, a, i[s]),
        easing: BS(n, s),
      });
    }
  }
  function XS(e, t) {
    for (let n = 0; n < e.length; n++) {
      e[n] = e[n] / (t + 1);
    }
  }
  function qS(e, t) {
    if (e.at === t.at) {
      if (e.value === null) {
        return 1;
      } else if (t.value === null) {
        return -1;
      } else {
        return 0;
      }
    } else {
      return e.at - t.at;
    }
  }
  function YS(e, t) {
    if (!t.has(e)) {
      t.set(e, {});
    }
    return t.get(e);
  }
  function $S(e, t) {
    t[e] ||= [];
    return t[e];
  }
  function KS(e) {
    if (Array.isArray(e)) {
      return e;
    } else {
      return [e];
    }
  }
  function ZS(e, t) {
    if (e && e[t]) {
      return {
        ...e,
        ...e[t],
      };
    } else {
      return {
        ...e,
      };
    }
  }
  const QS = (e) => typeof e === 'number';
  const JS = (e) => e.every(QS);
  class eb extends yu {
    constructor() {
      super(...arguments);
      this.type = 'object';
    }
    readValueFromInstance(e, t) {
      if (
        (function (e, t) {
          return e in t;
        })(t, e)
      ) {
        const n = e[t];
        if (typeof n === 'string' || typeof n === 'number') {
          return n;
        }
      }
    }
    getBaseTargetFromProps() {}
    removeValueFromRenderState(e, t) {
      delete t.output[e];
    }
    measureInstanceViewportBox() {
      return {
        x: {
          min: 0,
          max: 0,
        },
        y: {
          min: 0,
          max: 0,
        },
      };
    }
    build(e, t) {
      Object.assign(e.output, t);
    }
    renderInstance(e, t) {
      let { output: n } = t;
      Object.assign(e, n);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  }
  function tb(e) {
    const t = {
      presenceContext: null,
      props: {},
      visualState: {
        renderState: {
          transform: {},
          transformOrigin: {},
          style: {},
          vars: {},
          attrs: {},
        },
        latestValues: {},
      },
    };
    const n = nl(e) ? new Su(t) : new xu(t);
    n.mount(e);
    gu.set(e, n);
  }
  function nb(e) {
    const t = new eb({
      presenceContext: null,
      props: {},
      visualState: {
        renderState: {
          output: {},
        },
        latestValues: {},
      },
    });
    t.mount(e);
    gu.set(e, t);
  }
  function ib(e, t, n, i) {
    const r = [];
    if (
      (function (e, t) {
        return Ji(e) || typeof e === 'number' || (typeof e === 'string' && !VS(t));
      })(e, t)
    ) {
      r.push(tl(e, (VS(t) && t.default) || t, (n && n.default) || n));
    } else {
      const a = HS(e, t, i);
      const s = a.length;
      _a(Boolean(s), 'No valid elements provided.');
      for (let e = 0; e < s; e++) {
        const i = a[e];
        const o = i instanceof Element ? tb : nb;
        if (!gu.has(i)) {
          o(i);
        }
        const l = gu.get(i);
        const c = {
          ...n,
        };
        if ('delay' in c && typeof c.delay === 'function') {
          c.delay = c.delay(e, s);
        }
        r.push(
          ...Is(
            l,
            {
              ...t,
              transition: c,
            },
            {},
          ),
        );
      }
    }
    return r;
  }
  function rb(e, t, n) {
    const i = [];
    const r = (function (e, { defaultTransition: t = {}, ...n } = {}, i, r) {
      const a = t.duration || 0.3;
      const s = new Map();
      const o = new Map();
      const l = {};
      const c = new Map();
      let u = 0;
      let h = 0;
      let d = 0;
      for (let p = 0; p < e.length; p++) {
        const n = e[p];
        if (typeof n === 'string') {
          c.set(n, h);
          continue;
        }
        if (!Array.isArray(n)) {
          c.set(n.name, WS(h, n.at, u, c));
          continue;
        }
        let [s, f, m = {}] = n;
        if (m.at !== undefined) {
          h = WS(h, m.at, u, c);
        }
        let g = 0;
        const v = function (e, n, i, s = 0, o = 0) {
          const l = KS(e);
          const {
            delay: c = 0,
            times: u = ys(l),
            type: p = 'keyframes',
            repeat: f,
            repeatType: m,
            repeatDelay: v = 0,
            ...y
          } = n;
          let { ease: _ = t.ease || 'easeOut', duration: x } = n;
          const S = typeof c === 'function' ? c(s, o) : c;
          const b = l.length;
          const w = ri(p) ? p : r?.[p];
          if (b <= 2 && w) {
            let e = 100;
            if (b === 2 && JS(l)) {
              const t = l[1] - l[0];
              e = Math.abs(t);
            }
            const t = {
              ...y,
            };
            if (x !== undefined) {
              t.duration = ti(x);
            }
            const n = ii(t, e, w);
            _ = n.ease;
            x = n.duration;
          }
          if (x === null || x === undefined) {
            x = a;
          }
          const M = h + S;
          if (u.length === 1 && u[0] === 0) {
            u[1] = 1;
          }
          const E = u.length - l.length;
          if (E > 0) {
            vs(u, E);
          }
          if (l.length === 1) {
            l.unshift(null);
          }
          if (f) {
            _a(f < 20, 'Repeat count too high, must be less than 20');
            x = GS(x, f);
            const e = [...l];
            const t = [...u];
            _ = Array.isArray(_) ? [..._] : [_];
            const n = [..._];
            for (let i = 0; i < f; i++) {
              l.push(...e);
              for (let r = 0; r < e.length; r++) {
                u.push(t[r] + (i + 1));
                _.push(r === 0 ? 'linear' : BS(n, r - 1));
              }
            }
            XS(u, f);
          }
          const T = M + x;
          jS(i, l, _, u, M, T);
          g = Math.max(S + x, g);
          d = Math.max(T, d);
        };
        if (Ji(s)) {
          v(f, m, $S('default', YS(s, o)));
        } else {
          const e = HS(s, f, i, l);
          const t = e.length;
          for (let n = 0; n < t; n++) {
            const i = YS(e[n], o);
            for (const e in f) {
              v(f[e], ZS(m, e), $S(e, i), n, t);
            }
          }
        }
        u = h;
        h += g;
      }
      o.forEach((e, i) => {
        for (const r in e) {
          const a = e[r];
          a.sort(qS);
          const o = [];
          const l = [];
          const c = [];
          for (let e = 0; e < a.length; e++) {
            const { at: t, value: n, easing: i } = a[e];
            o.push(n);
            l.push(ui(0, d, t));
            c.push(i || 'easeOut');
          }
          if (l[0] !== 0) {
            l.unshift(0);
            o.unshift(o[0]);
            c.unshift('easeInOut');
          }
          if (l[l.length - 1] !== 1) {
            l.push(1);
            o.push(null);
          }
          if (!s.has(i)) {
            s.set(i, {
              keyframes: {},
              transition: {},
            });
          }
          const u = s.get(i);
          u.keyframes[r] = o;
          u.transition[r] = {
            ...t,
            duration: d,
            ease: c,
            times: l,
            ...n,
          };
        }
      });
      return s;
    })(e, t, n, {
      spring: ls,
    });
    r.forEach((e, t) => {
      let { keyframes: n, transition: r } = e;
      i.push(...ib(t, n, r));
    });
    return i;
  }
  const ab = function (e, t, n) {
    let i = [];
    var r;
    r = e;
    i = Array.isArray(r) && r.some(Array.isArray) ? rb(e, t, sb) : ib(e, t, n, sb);
    const a = new Zn(i);
    if (sb) {
      sb.animations.push(a);
    }
    return a;
  };
  var sb;
  const ob = {
    some: 0,
    all: 1,
  };
  function lb(t, { root: n, margin: i, amount: r, once: a = false } = {}) {
    const [s, o] = (0, e.useState)(false);
    (0, e.useEffect)(() => {
      if (!t.current || (a && s)) {
        return;
      }
      const e = {
        root: (n && n.current) || undefined,
        margin: i,
        amount: r,
      };
      return (function (e, t, { root: n, margin: i, amount: r = 'some' } = {}) {
        const a = yi(e);
        const s = new WeakMap();
        const o = new IntersectionObserver(
          (e) => {
            e.forEach((e) => {
              const n = s.get(e.target);
              if (e.isIntersecting !== Boolean(n)) {
                if (e.isIntersecting) {
                  const n = t(e);
                  if (typeof n === 'function') {
                    s.set(e.target, n);
                  } else {
                    o.unobserve(e.target);
                  }
                } else if (typeof n === 'function') {
                  n(e);
                  s.delete(e.target);
                }
              }
            });
          },
          {
            root: n,
            rootMargin: i,
            threshold: typeof r === 'number' ? r : ob[r],
          },
        );
        a.forEach((e) => o.observe(e));
        return () => o.disconnect();
      })(
        t.current,
        () => {
          o(true);
          if (a) {
            return undefined;
          } else {
            return () => o(false);
          }
        },
        e,
      );
    }, [n, t, i, a, r]);
    return s;
  }
  function cb(t) {
    let { to: n, suffix: i, label: r, testid: a, active: s } = t;
    const [o, l] = (0, e.useState)(0);
    const c = (0, e.useRef)(false);
    (0, e.useEffect)(() => {
      if (!s || c.current) {
        return;
      }
      c.current = true;
      const e = ab(0, n, {
        duration: 1.6,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (e) => l(e),
      });
      return () => e.stop();
    }, [s, n]);
    return (0, B.jsxs)('div', {
      'data-testid': a,
      children: [
        (0, B.jsxs)('p', {
          className:
            'font-display font-semibold tabular leading-none text-[clamp(2.6rem,6vw,5.5rem)] text-bone',
          children: [Math.round(o).toLocaleString('en-US'), i],
        }),
        (0, B.jsx)('p', {
          className: 'mt-2 font-mono text-[10px] sm:text-xs tracking-[0.24em] text-mute uppercase',
          children: r,
        }),
      ],
    });
  }
  const ub = ['Wells', 'Pipelines', 'Power', 'Fiber'];
  function hb(_p) {
    let { innerRef: t, layersLit: n, labelRefs: i } = _p;
    const { scrollYProgress: r } = PS({
      target: t,
      offset: ['start start', 'end end'],
    });
    const a = NS(r, [0, 0.07, 0.9, 0.99], [0, 1, 1, 0]);
    const s = lb(t, {
      margin: '-40% 0px -40% 0px',
    });
    return (0, B.jsx)('section', {
      id: 's6',
      ref: t,
      'data-testid': 'scene-06-layer-peel',
      className: 'relative h-[260vh]',
      children: (0, B.jsx)('div', {
        className: 'sticky top-0 h-screen overflow-hidden z-20 pointer-events-none',
        children: (0, B.jsxs)(bu.div, {
          style: {
            opacity: a,
          },
          className: 'mx-auto max-w-[1600px] px-5 sm:px-8 h-full relative',
          children: [
            (0, B.jsxs)('div', {
              className: 'pt-24 sm:pt-28 max-w-md',
              children: [
                (0, B.jsx)('p', {
                  className:
                    'font-mono text-[10px] sm:text-xs tracking-[0.34em] text-mute uppercase',
                  children: '06 · Multi-Layer GIS',
                }),
                (0, B.jsxs)('h2', {
                  className:
                    'mt-4 font-display font-semibold uppercase leading-[0.95] text-[clamp(2.2rem,4.6vw,4.2rem)] text-bone',
                  children: ['One continent.', (0, B.jsx)('br', {}), 'Every network.'],
                }),
              ],
            }),
            ub.map((e, t) =>
              (0, B.jsx)(
                'div',
                {
                  ref: (e) => {
                    i.current[t] = e;
                  },
                  className: 'absolute top-0 left-0',
                  'data-testid': `layer-label-${e.toLowerCase()}`,
                  children: (0, B.jsxs)('div', {
                    className: '-translate-y-1/2 flex items-center gap-2 whitespace-nowrap',
                    children: [
                      (0, B.jsx)('span', {
                        className:
                          'h-1.5 w-1.5 rounded-full transition-colors duration-300 ' +
                          (n[t] ? 'bg-pipe' : 'bg-white/25'),
                      }),
                      (0, B.jsxs)('span', {
                        className:
                          'font-mono text-[10px] sm:text-xs tracking-[0.26em] uppercase transition-colors duration-300 ' +
                          (n[t] ? 'text-bone' : 'text-mute'),
                        children: ['L', t + 1, ' · ', e],
                      }),
                    ],
                  }),
                },
                e,
              ),
            ),
            (0, B.jsxs)('div', {
              className: 'absolute right-5 sm:right-8 bottom-8 text-right space-y-7',
              children: [
                (0, B.jsx)(cb, {
                  to: 5000000,
                  suffix: '+',
                  label: 'Oil & gas wells mapped',
                  testid: 'counter-stat-5m-wells',
                  active: s,
                }),
                (0, B.jsx)(cb, {
                  to: 4000000,
                  suffix: '+',
                  label: 'Miles of pipelines, powerlines & fiber',
                  testid: 'counter-stat-4m-miles',
                  active: s,
                }),
                (0, B.jsx)('p', {
                  className:
                    'font-mono text-[9px] sm:text-[10px] tracking-[0.2em] text-mute uppercase',
                  children: 'Eight supply-chain segments, one dataset',
                }),
                (0, B.jsx)(function () {
                  const [op, so] = (0, e.useState)(false);
                  const [tb, st] = (0, e.useState)(0);
                  const core = [
                    'Upstream Oil & Gas (5M+ wells, acreages, directionals)',
                    'Natural Gas (Pipelines, meters, compressors, LNG, storage)',
                    'Crude Oil (Gathering/trunk lines, refineries, pump stations)',
                    'Other Liquids (NGL / LPG / HVL pipelines & fractionators)',
                    'Refined Products (Terminals, rail/truck loading, petrochem)',
                    'Power & Renewables (Transmission, substations, wind, solar, H2)',
                    'Telecommunications (Fiber-optic corridors & towers)',
                    'Other Industries (Water, CO2, H2, N2 & ammonia pipelines)',
                  ];
                  const aux = [
                    'Parcel Owners’ Data (land rights & proximity)',
                    'Live Weather Services (storms, rain, temperature, forecasts)',
                    'Energy Library (5M+ permits, investor decks, A&D deals)',
                    'Auxiliary Layers (basins, plays, wetlands, floodways, elevation)',
                  ];
                  return (0, B.jsxs)('div', {
                    className: 'mt-4 pointer-events-auto inline-block text-left',
                    'data-no-drag': true,
                    children: [
                      !op
                        ? (0, B.jsx)('button', {
                            type: 'button',
                            onClick: () => so(true),
                            className:
                              'rx-pill rounded-full border border-white/20 bg-black/65 backdrop-blur-md px-4 py-2 font-mono text-[10px] tracking-[0.2em] uppercase text-bone hover:border-white/50',
                            children: 'All 8 Datasets + Auxiliary →',
                          })
                        : (0, B.jsxs)('div', {
                            className:
                              'w-[320px] sm:w-[370px] rounded-xl border border-white/15 bg-black/85 backdrop-blur-xl p-4 shadow-2xl',
                            children: [
                              (0, B.jsxs)('div', {
                                className: 'flex items-center justify-between',
                                children: [
                                  (0, B.jsxs)('div', {
                                    className: 'flex gap-1.5',
                                    children: [
                                      (0, B.jsx)('button', {
                                        type: 'button',
                                        onClick: () => st(0),
                                        className:
                                          'rx-pill rounded px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase ' +
                                          (tb === 0
                                            ? 'bg-bone text-ink'
                                            : 'border border-white/15 text-mute'),
                                        children: '8 Core Datasets',
                                      }),
                                      (0, B.jsx)('button', {
                                        type: 'button',
                                        onClick: () => st(1),
                                        className:
                                          'rx-pill rounded px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] uppercase ' +
                                          (tb === 1
                                            ? 'bg-bone text-ink'
                                            : 'border border-white/15 text-mute'),
                                        children: 'Auxiliary Layers',
                                      }),
                                    ],
                                  }),
                                  (0, B.jsx)('button', {
                                    type: 'button',
                                    onClick: () => so(false),
                                    className: 'font-mono text-xs text-mute hover:text-bone',
                                    children: '×',
                                  }),
                                ],
                              }),
                              (0, B.jsx)('ul', {
                                className:
                                  'mt-3 space-y-1.5 text-[11px] leading-snug text-slate-300',
                                children: (tb === 0 ? core : aux).map((x) =>
                                  (0, B.jsx)(
                                    'li',
                                    {
                                      children: '• ' + x,
                                    },
                                    x,
                                  ),
                                ),
                              }),
                            ],
                          }),
                    ],
                  });
                }, {}),
              ],
            }),
          ],
        }),
      }),
    });
  }
  const db = [
    [
      'More Data Points',
      '5M+ wells and 4M+ miles of pipelines, powerlines, and fiber across North America.',
    ],
    [
      'Better Data Quality',
      'Updated monthly via regulatory filings, press releases, and aerial imagery verification.',
    ],
    [
      'More Data Attributes',
      'Ownership, operator, capacity, voltage, diameter, status, and linked A&D deal history.',
    ],
    [
      'Rapid Issue Resolution',
      'Direct access to Rextag GIS specialists for fast dataset corrections and custom queries.',
    ],
    [
      'Unlimited Training and Support',
      'Included annual onboarding, live map training, and GIS workflow support for your team.',
    ],
    [
      'Friendly and Professional Support Team',
      '19+ years serving 95% of major U.S. energy companies, developers, and financial analysts.',
    ],
  ];
  const pb = [
    'Energy DataLink™ (Web SaaS)',
    'Dynamic GIS File Geodatabases',
    'WMS / WFS / REST API Services',
    'SQL Server Direct Connections',
    'Printed Wall Maps & American Gas Book',
  ];
  function fb(_p) {
    let { innerRef: t } = _p;
    const { scrollYProgress: n } = PS({
      target: t,
      offset: ['start start', 'end end'],
    });
    const i = NS(n, [0, 0.15, 0.94, 1], [0, 1, 1, 0]);
    return (0, B.jsx)('section', {
      id: 's7',
      ref: t,
      'data-testid': 'scene-07-stage-card-invert',
      className: 'relative h-[240vh]',
      children: (0, B.jsx)('div', {
        className: 'sticky top-0 h-screen overflow-hidden z-20 pointer-events-none',
        children: (0, B.jsxs)(bu.div, {
          style: {
            opacity: i,
          },
          className: 'mx-auto max-w-[1600px] px-5 sm:px-8 h-full relative',
          children: [
            (0, B.jsxs)('div', {
              className: 'pt-20 sm:pt-24 max-w-lg',
              children: [
                (0, B.jsx)('p', {
                  className:
                    'font-mono text-[10px] sm:text-xs tracking-[0.34em] text-slate-500 uppercase',
                  children: '07 · Rextag Edge',
                }),
                (0, B.jsxs)('h2', {
                  className:
                    'mt-4 font-display font-semibold uppercase leading-[0.95] text-[clamp(2.2rem,4.6vw,4.2rem)] text-ink',
                  children: ['Why operators', (0, B.jsx)('br', {}), 'choose the Edge.'],
                }),
              ],
            }),
            (0, B.jsxs)('div', {
              className:
                'mt-8 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start max-w-[1200px]',
              children: [
                (0, B.jsxs)('div', {
                  className: 'space-y-4 pointer-events-auto',
                  'data-no-drag': true,
                  children: [
                    (0, B.jsx)('div', {
                      className: 'grid grid-cols-1 sm:grid-cols-2 gap-3',
                      children: db.map((x, t) =>
                        (0, B.jsx)(
                          bu.div,
                          {
                            initial: {
                              opacity: 0,
                              y: 22,
                            },
                            whileInView: {
                              opacity: 1,
                              y: 0,
                            },
                            viewport: {
                              once: true,
                              amount: 0.3,
                            },
                            transition: {
                              delay: t * 0.07,
                              duration: 0.55,
                              ease: [0.16, 1, 0.3, 1],
                            },
                            'data-testid': `edge-benefit-card-${t + 1}`,
                            className:
                              'scene-card rounded-lg border border-black/10 bg-white px-4 py-3.5',
                            children: (0, B.jsxs)('details', {
                              className: 'rx-details',
                              children: [
                                (0, B.jsxs)('summary', {
                                  className: 'text-sm font-medium text-ink leading-snug',
                                  children: [
                                    (0, B.jsxs)('span', {
                                      className: 'flex items-center gap-3',
                                      children: [
                                        (0, B.jsxs)('span', {
                                          className:
                                            'font-mono text-[10px] tracking-[0.2em] text-slate-400',
                                          children: ['0', t + 1],
                                        }),
                                        (0, B.jsx)('span', {
                                          children: x[0],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                (0, B.jsx)('p', {
                                  className: 'mt-2 pl-7 text-xs leading-relaxed text-slate-600',
                                  children: x[1],
                                }),
                              ],
                            }),
                          },
                          x[0],
                        ),
                      ),
                    }),
                    (0, B.jsx)(function () {
                      const [uc, su] = (0, e.useState)(0);
                      const u = [
                        {
                          k: 'Upstream',
                          t: 'Evaluate historical oil & gas well production, permits, and nearby midstream takeaway in any North American basin.',
                        },
                        {
                          k: 'Midstream',
                          t: 'Route proposed pipelines, analyze compressor & processing capacities, and screen synergistic M&A acquisition targets.',
                        },
                        {
                          k: 'Downstream',
                          t: 'Research refined product terminals with rail loading/unloading sorted by storage capacity, refineries & petrochem plants.',
                        },
                        {
                          k: 'Power & Data Centers',
                          t: 'Site solar farms and hyperscale data centers using substation proximity, transmission voltage & gas tie-in corridors.',
                        },
                      ];
                      return (0, B.jsxs)('div', {
                        className: 'rounded-lg border border-black/10 bg-white/90 px-4 py-3.5',
                        children: [
                          (0, B.jsx)('div', {
                            className: 'flex flex-wrap gap-1.5',
                            children: u.map((x, i) =>
                              (0, B.jsx)(
                                'button',
                                {
                                  type: 'button',
                                  onClick: () => su(i),
                                  className:
                                    'rx-pill rounded-md px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase ' +
                                    (uc === i
                                      ? 'bg-ink text-bone'
                                      : 'border border-black/10 text-slate-600 hover:text-ink'),
                                  children: x.k,
                                },
                                x.k,
                              ),
                            ),
                          }),
                          (0, B.jsx)('p', {
                            className: 'mt-2.5 text-xs leading-relaxed text-slate-700',
                            children: u[uc].t,
                          }),
                        ],
                      });
                    }, {}),
                  ],
                }),
                (0, B.jsxs)(bu.div, {
                  initial: {
                    opacity: 0,
                    y: 22,
                  },
                  whileInView: {
                    opacity: 1,
                    y: 0,
                  },
                  viewport: {
                    once: true,
                    amount: 0.3,
                  },
                  transition: {
                    delay: 0.2,
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  },
                  'data-testid': 'product-card-energy-datalink',
                  className: 'scene-card rounded-xl bg-ink text-bone p-6',
                  children: [
                    (0, B.jsxs)('div', {
                      className: 'flex items-center justify-between',
                      children: [
                        (0, B.jsx)('p', {
                          className:
                            'font-mono text-[10px] tracking-[0.3em] uppercase text-slate-400',
                          children: 'Energy DataLink',
                        }),
                        (0, B.jsx)('span', {
                          className: 'font-mono text-[9px] tracking-[0.2em] uppercase text-fiber',
                          children: 'Deliverables',
                        }),
                      ],
                    }),
                    (0, B.jsx)('div', {
                      className: 'mt-5 space-y-2.5',
                      children: pb.map((e) =>
                        (0, B.jsxs)(
                          'div',
                          {
                            className:
                              'flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-3',
                            children: [
                              (0, B.jsx)('span', {
                                className: 'h-1.5 w-1.5 rounded-full bg-pipe shrink-0',
                              }),
                              (0, B.jsx)('span', {
                                className: 'text-sm text-bone/90',
                                children: e,
                              }),
                            ],
                          },
                          e,
                        ),
                      ),
                    }),
                    (0, B.jsx)('div', {
                      className: 'hairline my-5',
                    }),
                    (0, B.jsx)('p', {
                      className:
                        'font-mono text-[9px] sm:text-[10px] leading-relaxed tracking-[0.16em] uppercase text-slate-400',
                      children: '95% of major U.S. energy companies · 19 years in operation',
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    });
  }
  const mb = [
    'Upstream Oil and Gas',
    'Natural Gas Infrastructure',
    'Crude Oil Infrastructure',
    'Other Liquids (NGL/LPG/HVL)',
    'Refined Products Infrastructure',
    'Power and Renewables',
    'Telecommunications Infrastructure',
    'Other Industries',
  ];
  const gb = [
    'top-[16%] left-[6%]',
    'top-[14%] right-[8%]',
    'top-[30%] left-[10%]',
    'top-[30%] right-[5%]',
    'bottom-[30%] left-[4%]',
    'bottom-[28%] right-[10%]',
    'bottom-[15%] left-[12%]',
    'bottom-[14%] right-[6%]',
  ];
  function vb(_p) {
    let { innerRef: t } = _p;
    const [warpPhase, setWarpPhase] = (0, e.useState)(0);
    const portalRef = (0, e.useRef)(null);
    const phaseRef = (0, e.useRef)(0);
    const portalSpinRef = (0, e.useRef)(0);
    (0, e.useEffect)(() => {
      phaseRef.current = warpPhase;
    }, [warpPhase]);
    (0, e.useEffect)(() => {
      if (warpPhase === 0 || !portalRef.current) return;
      const cv = portalRef.current;
      let ren;
      try {
        ren = new kx({ canvas: cv, alpha: true, antialias: true });
      } catch (_) {
        return;
      }
      ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      ren.setSize(window.innerWidth, window.innerHeight, false);
      ren.setClearColor(0, 0);
      const sc = new Of();
      const cam = new Lv(40, window.innerWidth / window.innerHeight, 0.1, 100);
      const zk = (window.__world && window.__world.zoomK) || 1;
      cam.position.set(0, 2.35 * zk, 6.7 * zk);
      sc.add(new Uv(14674175, 0.75));
      const dl = new Iv(16773596, 1.35);
      dl.position.set(5, 3, 4);
      sc.add(dl);
      const tl = new yv();
      const mapD = tl.load('/textures/earth-dark.jpg');
      const mapN = tl.load('/textures/earth-night.jpg');
      mapD.colorSpace = Bd;
      mapN.colorSpace = Bd;
      const earthM = new eg(
        new Ig(2, 64, 48),
        new Hg({
          map: mapD,
          emissive: new If(16771266),
          emissiveMap: mapN,
          emissiveIntensity: 1.45,
          roughness: 0.72,
          metalness: 0.08,
        }),
      );
      earthM.rotation.y = (window.__world && window.__world.spin) || 0;
      sc.add(earthM);
      const atmoM = new eg(
        new Ig(2.08, 48, 36),
        new Bg({
          transparent: true,
          depthWrite: false,
          side: 1,
          vertexShader:
            'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }',
          fragmentShader:
            'varying vec3 vN; varying vec3 vV; void main(){ float f=pow(clamp(1.0-abs(dot(vN,vV)),0.0,1.0),3.2); gl_FragColor=vec4(0.32,0.68,1.0,f*0.72); }',
        }),
      );
      sc.add(atmoM);
      let lookY = 4.6;
      let raf = 0;
      let alive = true;
      const onRes = () => {
        ren.setSize(window.innerWidth, window.innerHeight, false);
        cam.aspect = window.innerWidth / window.innerHeight;
        cam.updateProjectionMatrix();
      };
      window.addEventListener('resize', onRes);
      const renderLoop = () => {
        if (!alive) return;
        raf = requestAnimationFrame(renderLoop);
        const ph = phaseRef.current;
        const targetY = ph === 1 ? 3.15 : 2.4;
        lookY += (targetY - lookY) * 0.085;
        earthM.rotation.y += 0.0012;
        portalSpinRef.current = earthM.rotation.y;
        cam.lookAt(0, lookY, 0);
        ren.render(sc, cam);
      };
      renderLoop();
      return () => {
        alive = false;
        cancelAnimationFrame(raf);
        window.removeEventListener('resize', onRes);
        ren.dispose();
      };
    }, [warpPhase > 0]);
    const loopToTitle = (0, e.useCallback)(() => {
      if (warpPhase > 0) return;
      window.__rxRigDeleted = true;
      if (window.__world && window.__world.heroTurbine) {
        window.__world.heroTurbine.visible = false;
      }
      setWarpPhase(1);
      setTimeout(() => {
        setWarpPhase(2);
      }, 680);
      setTimeout(() => {
        if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
          window.__lenis.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo(0, 0);
        }
        if (window.__world) {
          const w = window.__world;
          const zk = w.zoomK || 1;
          w.camPos.set(0, 2.35 * zk, 6.7 * zk);
          w.tgtPos.set(0, 2.35 * zk, 6.7 * zk);
          w.camLook.set(0, 2.4, 0);
          w.tgtLook.set(0, 2.4, 0);
          w.camUp.set(0, 1, 0);
          w.fov = 40;
          w.tgtFov = 40;
          w.introT = 1;
          w.heroTurbine.visible = false;
          w.spin = portalSpinRef.current;
          if (w.earthGroup) w.earthGroup.rotation.y = w.spin;
        }
        window.dispatchEvent(new CustomEvent('rx-hero-reenter'));
        setWarpPhase(3);
        setTimeout(() => {
          setWarpPhase(0);
          window.__rxRigDeleted = false;
        }, 280);
      }, 1340);
    }, [warpPhase]);
    (0, e.useEffect)(() => {
      let acc = 0;
      const onWheel = (ev) => {
        if (ev.deltaY <= 0) {
          acc = 0;
          return;
        }
        const nearBottom =
          window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 18;
        if (nearBottom) {
          acc += ev.deltaY;
          if (acc > 140) {
            acc = 0;
            loopToTitle();
          }
        } else {
          acc = 0;
        }
      };
      window.addEventListener('wheel', onWheel, { passive: true });
      return () => window.removeEventListener('wheel', onWheel);
    }, [loopToTitle]);
    return (0, B.jsxs)('section', {
      id: 's8',
      ref: t,
      'data-testid': 'scene-08-pull-back-cta',
      className: 'relative',
      style: { zIndex: 20, background: 'transparent' },
      children: [
        warpPhase > 0 &&
          (0, B.jsx)('canvas', {
            ref: portalRef,
            'aria-hidden': 'true',
            style: {
              position: 'fixed',
              inset: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 99990,
              pointerEvents: 'none',
              opacity: warpPhase === 3 ? 0 : 1,
              transition: 'opacity 0.26s ease',
            },
          }),
        (0, B.jsx)('div', {
          style: {
            minHeight: '92vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '120px 24px 84px',
            position: 'relative',
            opacity: warpPhase >= 2 ? 0 : 1,
            transform: warpPhase >= 2 ? 'translateY(-40px)' : 'translateY(0)',
            transition:
              'opacity 0.42s cubic-bezier(0.2, 0, 0, 1), transform 0.56s cubic-bezier(0.22, 1, 0.36, 1)',
          },
          children: (0, B.jsxs)(bu.div, {
            initial: { opacity: 0, y: 28 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.35 },
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
            style: {
              maxWidth: '820px',
              width: '100%',
              borderTop: '1px solid rgba(255,255,255,0.14)',
              borderBottom: '1px solid rgba(255,255,255,0.14)',
              padding: '56px 24px',
              position: 'relative',
              background:
                'radial-gradient(ellipse at center, rgba(8,10,14,0.62) 0%, rgba(8,10,14,0.18) 70%, transparent 100%)',
            },
            children: [
              (0, B.jsx)('p', {
                style: {
                  fontFamily: 'Geist Mono, monospace',
                  fontSize: '11px',
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: '#FF8747',
                  margin: 0,
                },
                children: '29.7604° N · 95.3698° W · HOUSTON, TX',
              }),
              (0, B.jsxs)('h2', {
                style: {
                  fontFamily: 'Onest, sans-serif',
                  fontWeight: 400,
                  fontSize: 'clamp(2.8rem, 6.4vw, 5.6rem)',
                  lineHeight: 0.98,
                  letterSpacing: '-0.04em',
                  color: '#F5F4F0',
                  margin: '20px 0 18px',
                },
                children: ['See your network', (0, B.jsx)('br', {}), 'on Rextag.'],
              }),
              (0, B.jsx)('p', {
                style: {
                  fontFamily: 'Onest, sans-serif',
                  fontSize: '15.5px',
                  lineHeight: 1.55,
                  color: 'rgba(245,244,240,0.68)',
                  maxWidth: '42ch',
                  margin: '0 auto 32px',
                },
                children:
                  '5,000,000+ wells and 4,000,000+ miles of pipelines, powerlines, and fiber — unified in one coordinate truth.',
              }),
              (0, B.jsxs)('div', {
                style: {
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '24px',
                  flexWrap: 'wrap',
                  pointerEvents: 'auto',
                },
                children: [
                  (0, B.jsx)('a', {
                    href: 'https://rextag.com/pages/contact-us',
                    target: '_blank',
                    rel: 'noreferrer',
                    'data-testid': 'cta-start-free-trial-primary',
                    style: {
                      background: '#F5F4F0',
                      color: '#080A0E',
                      borderRadius: '6px',
                      padding: '15px 28px',
                      fontFamily: 'Geist Mono, monospace',
                      fontSize: '11.5px',
                      fontWeight: 500,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                    },
                    children: 'Start Free Trial →',
                  }),
                  (0, B.jsx)('a', {
                    href: 'https://rextag.com/pages/product-overview',
                    target: '_blank',
                    rel: 'noreferrer',
                    'data-testid': 'cta-schedule-demo-secondary',
                    style: {
                      color: 'rgba(245,244,240,0.82)',
                      fontFamily: 'Geist Mono, monospace',
                      fontSize: '11.5px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                      borderBottom: '1px solid rgba(255,255,255,0.3)',
                      paddingBottom: '4px',
                    },
                    children: 'Schedule Demo',
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, B.jsx)('div', {
          'data-testid': 'rextag-loop-footer',
          style: {
            position: 'relative',
            zIndex: 30,
            pointerEvents: 'auto',
            background: '#F5F4F0',
            color: '#111318',
            padding: '56px 48px 40px',
            borderTop: '1px solid rgba(17,19,24,0.12)',
            transform: warpPhase >= 2 ? 'translateY(-108vh)' : 'translateY(0)',
            opacity: warpPhase >= 2 ? 0 : 1,
            transition:
              'transform 0.62s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.42s cubic-bezier(0.2, 0, 0, 1)',
          },
          children: (0, B.jsxs)('div', {
            style: { maxWidth: '1380px', margin: '0 auto' },
            children: [
              (0, B.jsxs)('div', {
                style: {
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '24px',
                },
                children: [
                  (0, B.jsxs)('div', {
                    style: {
                      fontFamily: 'Onest, sans-serif',
                      fontWeight: 600,
                      fontSize: 'clamp(4.4rem, 14vw, 12rem)',
                      lineHeight: 0.86,
                      letterSpacing: '-0.05em',
                    },
                    children: [
                      'REXTAG',
                      (0, B.jsx)('span', { style: { color: '#D94E0F' }, children: '.' }),
                    ],
                  }),
                  (0, B.jsx)('button', {
                    type: 'button',
                    onClick: loopToTitle,
                    style: {
                      background: '#0A0C10',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '14px 24px',
                      fontFamily: 'Geist Mono, monospace',
                      fontSize: '11.5px',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      marginBottom: '20px',
                    },
                    children: 'RETURN TO ORBIT · 01 ↑',
                  }),
                ],
              }),
              (0, B.jsxs)('div', {
                style: {
                  marginTop: '28px',
                  paddingTop: '18px',
                  borderTop: '1px solid rgba(17,19,24,0.1)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  fontFamily: 'Geist Mono, monospace',
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#5A5F6B',
                },
                children: [
                  (0, B.jsx)('span', {
                    children: 'Houston, TX · Global Coverage 120+ Countries · (281) 938-9721',
                  }),
                  (0, B.jsx)('span', {
                    style: { color: '#D94E0F' },
                    children: '↓ Keep scrolling down to re-enter orbit',
                  }),
                ],
              }),
            ],
          }),
        }),
      ],
    });
  }
  const yb = ['s1', 's2', 's3', 's4', 's5', 's7', 's8'];
  function _b(e) {
    let { active: t, white: n, onJump: i } = e;
    const _s5El = typeof document !== 'undefined' ? document.getElementById('s5') : null;
    const _inSite =
      t === 's5' ||
      t === 's6' ||
      t === 's7' ||
      t === 's8' ||
      (_s5El && window.scrollY >= _s5El.offsetTop - window.innerHeight * 0.35);
    const _vis = yb.slice(0, 5);
    const r = _vis.indexOf(t);
    return (0, B.jsx)('nav', {
      'data-testid': 'nav-scene-telemetry-strip',
      style: {
        opacity: _inSite ? 0 : 1,
        pointerEvents: _inSite ? 'none' : 'auto',
        transition: 'opacity 0.35s ease',
      },
      className: 'fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col gap-2.5',
      children: _vis.map((e, t) =>
        (0, B.jsxs)(
          'button',
          {
            'data-no-drag': true,
            'data-testid': `telemetry-jump-${e}`,
            onClick: () => i(e),
            className:
              'flex items-center justify-end gap-2 font-mono text-[10px] tracking-[0.2em] transition-colors duration-300 ' +
              (t === r
                ? n
                  ? 'text-ink'
                  : 'text-pipe'
                : n
                  ? 'text-slate-400 hover:text-ink'
                  : 'text-mute hover:text-bone'),
            children: [
              (0, B.jsx)('span', {
                className:
                  'h-px w-4 transition-colors duration-300 ' +
                  (t === r ? (n ? 'bg-ink' : 'bg-pipe') : 'bg-white/20'),
              }),
              '0',
              t + 1,
            ],
          },
          e,
        ),
      ),
    });
  }
  function RxSiteHost(_p) {
    const hostRef = (0, e.useRef)(null);
    (0, e.useEffect)(() => {
      const el = hostRef.current;
      const pl = window.__RX_SITE_PAYLOAD;
      if (!el || !pl || el.shadowRoot) {
        return;
      }
      const sr = el.attachShadow({
        mode: 'open',
      });
      window.__rxSiteShadow = sr;
      const st = document.createElement('style');
      st.textContent = pl.css;
      sr.appendChild(st);
      const wrap = document.createElement('div');
      wrap.innerHTML = pl.html;
      sr.appendChild(wrap);
      try {
        new Function(pl.js)();
      } catch (err) {
        console.error('RxSiteHost JS:', err);
      }
      setTimeout(() => window.dispatchEvent(new Event('resize')), 120);
    }, []);
    (0, e.useEffect)(() => {
      if (hostRef.current) {
        hostRef.current.setAttribute('data-site-active', _p.active ? 'true' : 'false');
      }
    }, [_p.active]);
    return (0, B.jsx)('section', {
      id: 's5',
      ref: _p.innerRef,
      'data-testid': 'rextag-full-website',
      style: {
        position: 'relative',
        zIndex: 25,
        background: '#ffffff',
        width: '100%',
        minHeight: '100vh',
      },
      children: (0, B.jsx)('div', {
        ref: hostRef,
        style: {
          width: '100%',
        },
      }),
    });
  }
  function xb() {
    const t = (0, e.useRef)(null);
    const n = (0, e.useRef)(null);
    const i = (0, e.useRef)(null);
    const r = (0, e.useRef)(null);
    const a = (0, e.useRef)([]);
    const s = (0, e.useRef)(null);
    const o = (0, e.useRef)(null);
    const l = (0, e.useRef)(null);
    const c = (0, e.useRef)(null);
    const u = (0, e.useRef)(null);
    const h = (0, e.useRef)(null);
    const d = (0, e.useRef)(null);
    const [p, f] = (0, e.useState)({
      section: 's1',
      wind: 2.7,
      hoverPart: null,
      layersLit: [false, false, false, false],
      white: false,
    });
    const [rp, srp] = (0, e.useState)(0);
    (0, e.useEffect)(() => {
      const onP = (ev) => srp(ev.detail || 0);
      window.addEventListener('rx-reenter-phase', onP);
      return () => window.removeEventListener('rx-reenter-phase', onP);
    }, []);
    (0, e.useEffect)(() => {
      const e = new Yx(t.current, (e) => {
        f({
          section: e.section,
          wind: e.wind,
          hoverPart: e.hoverPart,
          layersLit: e.layersLit,
          white: e.white > 0.5,
        });
      });
      e.bindWhiteOverlay(n.current);
      window.__world = e;
      if (i.current) {
        e.bindAnchor('t1', i.current);
        e.bindAnchor('t2', i.current);
      }
      if (r.current) {
        e.bindAnchor('partLabel', r.current);
      }
      a.current.forEach((t, n) => t && e.bindAnchor(`l${n}`, t));
      const s = () => {
        const t = document.documentElement.scrollHeight - window.innerHeight;
        if (t <= 0) {
          return;
        }
        const n = yb.map((e) => {
          const n = document.getElementById(e);
          if (!n) {
            return {
              id: e,
              start: 0,
              end: 0,
            };
          }
          const i = n.getBoundingClientRect().top + window.scrollY;
          return {
            id: e,
            start: i / t,
            end: (i + n.offsetHeight) / t,
          };
        });
        e.setRanges(n);
      };
      s();
      const o = setTimeout(s, 600);
      const l = setTimeout(s, 2200);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(s);
      }
      window.addEventListener('resize', s);
      return () => {
        clearTimeout(o);
        clearTimeout(l);
        window.removeEventListener('resize', s);
        e.dispose();
      };
    }, []);
    return (0, B.jsxs)('main', {
      className: 'bg-void text-bone',
      'data-testid': 'rextag-scrollytelling-root',
      children: [
        (0, B.jsx)(bu.div, {
          ref: n,
          className: 'fixed inset-0 z-[9] bg-stage pointer-events-none',
          style: {
            opacity: 0,
            display:
              p.section === 's5' || p.section === 's6' || p.section === 's7' || p.section === 's8'
                ? 'none'
                : 'block',
          },
          'data-testid': 'stage-invert-overlay',
        }),
        (0, B.jsx)('canvas', {
          ref: t,
          'data-testid': 'hero-threejs-globe-canvas',
          className: 'fixed inset-0 pointer-events-none',
          style: {
            zIndex: rp > 0 ? 9990 : 10,
          },
        }),
        (0, B.jsx)(Kx, {
          stageWhite:
            p.white ||
            p.section === 's5' ||
            p.section === 's6' ||
            p.section === 's7' ||
            p.section === 's8',
        }),
        (0, B.jsx)(_b, {
          active: p.section,
          white: p.white,
          onJump: (e) => {
            const t = document.getElementById(e);
            if (t && window.__lenis) {
              window.__lenis.scrollTo(t, {
                duration: 1.4,
              });
            }
          },
        }),
        (0, B.jsx)(Jx, {}),
        (0, B.jsx)(IS, {
          innerRef: s,
        }),
        (0, B.jsx)(US, {
          innerRef: o,
        }),
        (0, B.jsx)(OS, {
          active: p.section === 's3',
          wind: p.wind,
          tagRef: i,
        }),
        (0, B.jsx)(kS, {
          innerRef: l,
        }),
        (0, B.jsx)(RxSiteHost, {
          innerRef: c,
          active: p.section === 's5' || p.section === 's7' || p.section === 's8',
        }),
        (0, B.jsx)('div', {
          id: 's7',
          ref: h,
          style: {
            height: 0,
            overflow: 'hidden',
          },
        }),
        (0, B.jsx)(vb, {
          innerRef: d,
        }),
        (0, B.jsx)('div', {
          className: 'grain',
          'aria-hidden': 'true',
          style: {
            opacity:
              p.section === 's5' || p.section === 's6' || p.section === 's7' || p.section === 's8'
                ? 0
                : 1,
          },
        }),
      ],
    });
  }
  class Sb extends e.Component {
    constructor(e) {
      super(e);
      this.state = {
        failed: false,
      };
    }
    static getDerivedStateFromError() {
      return {
        failed: true,
      };
    }
    render() {
      if (this.state.failed) {
        return (0, B.jsx)('div', {
          className: 'min-h-screen flex items-center justify-center bg-void text-bone',
          children: (0, B.jsx)('p', {
            className: 'font-mono text-xs tracking-[0.2em] uppercase',
            children: 'Something broke mid-scroll — reload to restart the descent',
          }),
        });
      } else {
        return this.props.children;
      }
    }
  }
  const bb = function () {
    (0, e.useEffect)(() => {
      const e = new kn({
        duration: 1.15,
        smoothWheel: true,
      });
      let t;
      window.__lenis = e;
      const n = (i) => {
        e.raf(i);
        t = requestAnimationFrame(n);
      };
      t = requestAnimationFrame(n);
      return () => {
        cancelAnimationFrame(t);
        e.destroy();
        window.__lenis = null;
      };
    }, []);
    return (0, B.jsx)(Sb, {
      children: (0, B.jsx)(En, {
        reducedMotion: 'user',
        children: (0, B.jsx)(hn, {
          children: (0, B.jsx)(Pt, {
            children: (0, B.jsx)(Rt, {
              path: '/*',
              element: (0, B.jsx)(xb, {}),
            }),
          }),
        }),
      }),
    });
  };
  const wb = new (class {
    #y;
    #f;
    #c;
    #_;
    #x;
    #S;
    #b;
    #w;
    constructor(e = {}) {
      this.#y = e.queryCache || new D();
      this.#f = e.mutationCache || new U();
      this.#c = e.defaultOptions || {};
      this.#_ = new Map();
      this.#x = new Map();
      this.#S = 0;
    }
    mount() {
      this.#S++;
      if (this.#S === 1) {
        this.#b = w.subscribe(async (e) => {
          if (e) {
            await this.resumePausedMutations();
            this.#y.onFocus();
          }
        });
        this.#w = M.subscribe(async (e) => {
          if (e) {
            await this.resumePausedMutations();
            this.#y.onOnline();
          }
        });
      }
    }
    unmount() {
      this.#S--;
      if (this.#S === 0) {
        this.#b?.();
        this.#b = undefined;
        this.#w?.();
        this.#w = undefined;
      }
    }
    isFetching(e) {
      return this.#y.findAll({
        ...e,
        fetchStatus: 'fetching',
      }).length;
    }
    isMutating(e) {
      return this.#f.findAll({
        ...e,
        status: 'pending',
      }).length;
    }
    getQueryData(e) {
      const t = this.defaultQueryOptions({
        queryKey: e,
      });
      return this.#y.get(t.queryHash)?.state.data;
    }
    ensureQueryData(e) {
      const t = this.getQueryData(e.queryKey);
      if (t === undefined) {
        return this.fetchQuery(e);
      }
      {
        const n = this.defaultQueryOptions(e);
        const i = this.#y.build(this, n);
        if (e.revalidateIfStale && i.isStaleByTime(s(n.staleTime, i))) {
          this.prefetchQuery(n);
        }
        return Promise.resolve(t);
      }
    }
    getQueriesData(e) {
      return this.#y.findAll(e).map((e) => {
        let { queryKey: t, state: n } = e;
        return [t, n.data];
      });
    }
    setQueryData(e, t, n) {
      const i = this.defaultQueryOptions({
        queryKey: e,
      });
      const r = this.#y.get(i.queryHash);
      const a = r?.state.data;
      const s = (function (e, t) {
        if (typeof e === 'function') {
          return e(t);
        } else {
          return e;
        }
      })(t, a);
      if (s !== undefined) {
        return this.#y.build(this, i).setData(s, {
          ...n,
          manual: true,
        });
      }
    }
    setQueriesData(e, t, n) {
      return S.batch(() =>
        this.#y.findAll(e).map((e) => {
          let { queryKey: i } = e;
          return [i, this.setQueryData(i, t, n)];
        }),
      );
    }
    getQueryState(e) {
      const t = this.defaultQueryOptions({
        queryKey: e,
      });
      return this.#y.get(t.queryHash)?.state;
    }
    removeQueries(e) {
      const t = this.#y;
      S.batch(() => {
        t.findAll(e).forEach((e) => {
          t.remove(e);
        });
      });
    }
    resetQueries(e, t) {
      const n = this.#y;
      const i = {
        type: 'active',
        ...e,
      };
      return S.batch(() => {
        n.findAll(e).forEach((e) => {
          e.reset();
        });
        return this.refetchQueries(i, t);
      });
    }
    cancelQueries(e = {}) {
      const t = {
        revert: true,
        ...(arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {}),
      };
      const n = S.batch(() => this.#y.findAll(e).map((e) => e.cancel(t)));
      return Promise.all(n).then(a).catch(a);
    }
    invalidateQueries(e = {}, t = {}) {
      return S.batch(() => {
        this.#y.findAll(e).forEach((e) => {
          e.invalidate();
        });
        if (e.refetchType === 'none') {
          return Promise.resolve();
        }
        const n = {
          ...e,
          type: e.refetchType ?? e.type ?? 'active',
        };
        return this.refetchQueries(n, t);
      });
    }
    refetchQueries(e = {}, t) {
      const n = {
        ...t,
        cancelRefetch: t?.cancelRefetch ?? true,
      };
      const i = S.batch(() =>
        this.#y
          .findAll(e)
          .filter((e) => !e.isDisabled())
          .map((e) => {
            let t = e.fetch(undefined, n);
            if (!n.throwOnError) {
              t = t.catch(a);
            }
            if (e.state.fetchStatus === 'paused') {
              return Promise.resolve();
            } else {
              return t;
            }
          }),
      );
      return Promise.all(i).then(a);
    }
    fetchQuery(e) {
      const t = this.defaultQueryOptions(e);
      if (t.retry === undefined) {
        t.retry = false;
      }
      const n = this.#y.build(this, t);
      if (n.isStaleByTime(s(t.staleTime, n))) {
        return n.fetch(t);
      } else {
        return Promise.resolve(n.state.data);
      }
    }
    prefetchQuery(e) {
      return this.fetchQuery(e).then(a).catch(a);
    }
    fetchInfiniteQuery(e) {
      e.behavior = k(e.pages);
      return this.fetchQuery(e);
    }
    prefetchInfiniteQuery(e) {
      return this.fetchInfiniteQuery(e).then(a).catch(a);
    }
    ensureInfiniteQueryData(e) {
      e.behavior = k(e.pages);
      return this.ensureQueryData(e);
    }
    resumePausedMutations() {
      if (M.isOnline()) {
        return this.#f.resumePausedMutations();
      } else {
        return Promise.resolve();
      }
    }
    getQueryCache() {
      return this.#y;
    }
    getMutationCache() {
      return this.#f;
    }
    getDefaultOptions() {
      return this.#c;
    }
    setDefaultOptions(e) {
      this.#c = e;
    }
    setQueryDefaults(e, t) {
      this.#_.set(u(e), {
        queryKey: e,
        defaultOptions: t,
      });
    }
    getQueryDefaults(e) {
      const t = [...this.#_.values()];
      let n = {};
      t.forEach((t) => {
        if (h(e, t.queryKey)) {
          n = {
            ...n,
            ...t.defaultOptions,
          };
        }
      });
      return n;
    }
    setMutationDefaults(e, t) {
      this.#x.set(u(e), {
        mutationKey: e,
        defaultOptions: t,
      });
    }
    getMutationDefaults(e) {
      const t = [...this.#x.values()];
      let n = {};
      t.forEach((t) => {
        if (h(e, t.mutationKey)) {
          n = {
            ...n,
            ...t.defaultOptions,
          };
        }
      });
      return n;
    }
    defaultQueryOptions(e) {
      if (e._defaulted) {
        return e;
      }
      const t = {
        ...this.#c.queries,
        ...this.getQueryDefaults(e.queryKey),
        ...e,
        _defaulted: true,
      };
      t.queryHash ||= c(t.queryKey, t);
      if (t.refetchOnReconnect === undefined) {
        t.refetchOnReconnect = t.networkMode !== 'always';
      }
      if (t.throwOnError === undefined) {
        t.throwOnError = !!t.suspense;
      }
      if (!t.networkMode && t.persister) {
        t.networkMode = 'offlineFirst';
      }
      if (t.enabled !== true && t.queryFn === _) {
        t.enabled = false;
      }
      return t;
    }
    defaultMutationOptions(e) {
      if (e?._defaulted) {
        return e;
      } else {
        return {
          ...this.#c.mutations,
          ...(e?.mutationKey && this.getMutationDefaults(e.mutationKey)),
          ...e,
          _defaulted: true,
        };
      }
    }
    clear() {
      this.#y.clear();
      this.#f.clear();
    }
  })({
    defaultOptions: {
      queries: {
        staleTime: 60000,
        refetchOnWindowFocus: false,
      },
    },
  });
  i.createRoot(document.getElementById('root')).render(
    (0, B.jsx)(H, {
      client: wb,
      children: (0, B.jsx)(bb, {}),
    }),
  );
