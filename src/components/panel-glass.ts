import * as THREE from "three";

export const panelHeight = 10 / 16;
// Keep the original front surface and projected links anchored. Remove thickness from the back.
export const panelFront = 0.025;
const panelDepth = 0.014;
const bezel = 0.0065;
const faceInset = 0.0055;
const corner = 0.041;

function roundedPath(path: THREE.Path, width: number, height: number, r: number) {
  const x = width / 2,
    y = height / 2;
  path.moveTo(-x + r, -y);
  path.lineTo(x - r, -y);
  path.quadraticCurveTo(x, -y, x, -y + r);
  path.lineTo(x, y - r);
  path.quadraticCurveTo(x, y, x - r, y);
  path.lineTo(-x + r, y);
  path.quadraticCurveTo(-x, y, -x, y - r);
  path.lineTo(-x, -y + r);
  path.quadraticCurveTo(-x, -y, -x + r, -y);
  path.closePath();
}

export function createPanelGeometry() {
  const shell = new THREE.Shape();
  roundedPath(shell, 1, panelHeight, corner);
  const aperture = new THREE.Path();
  roundedPath(aperture, 1 - 2 * bezel, panelHeight - 2 * bezel, corner - bezel);
  shell.holes.push(aperture);
  const frame = new THREE.ExtrudeGeometry(shell, {
    depth: panelDepth,
    bevelEnabled: true,
    bevelSize: 0.0013,
    bevelThickness: 0.0015,
    bevelSegments: 2,
    curveSegments: 6,
    steps: 1,
  });
  frame.translate(0, 0, panelFront - panelDepth);
  return { frame, face: new THREE.PlaneGeometry(1, 1) };
}

const finishes = [
  [0x17333d, 0x7db6b4],
  [0x342b39, 0xb9a2c2],
  [0x293740, 0x91aabc],
  [0x34312b, 0xbca888],
  [0x20333a, 0x83aeb9],
] as const;

export function createPanelGlass(
  index: number,
  geometry: ReturnType<typeof createPanelGeometry>,
  ceilingNdc: THREE.IUniform<number>,
  reflection: THREE.IUniform<THREE.Vector2>,
  fontFamily: string,
) {
  const [ink, glint] = finishes[index % finishes.length]!;
  const surface = document.createElement("canvas");
  surface.width = 1024;
  // One atlas keeps the resting title and the hover copy in the same GPU texture.
  surface.height = 1280;
  const ctx = surface.getContext("2d");
  if (!ctx) throw new Error("Section surface unavailable");
  const lettering = new THREE.CanvasTexture(surface);
  const preview = { value: 0 };
  const sweep = { value: -1 };
  let engaged = false,
    changedAt = 0,
    initialAmount = 0;
  const lightLevel = { value: 1 };
  const reveal = { value: 1 };
  const accent = { value: new THREE.Color(glint) };
  const glass = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    forceSinglePass: true,
    uniforms: {
      lettering: { value: lettering },
      preview,
      sweep,
      ink: { value: new THREE.Color(ink) },
      accent,
      ceilingNdc,
      lightLevel,
      reveal,
      reflection,
    },
    vertexShader: `
      uniform float ceilingNdc; varying float belowHeader;
      varying vec2 pane; varying vec3 eye;
      void main() {
        pane = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        // Normalize the axes separately: the title plane scales to a landscape aperture.
        eye = transpose(mat3(normalize(modelViewMatrix[0].xyz), normalize(modelViewMatrix[1].xyz),
          normalize(modelViewMatrix[2].xyz))) * -mv.xyz;
        gl_Position = projectionMatrix * mv;
        belowHeader = ceilingNdc * gl_Position.w - gl_Position.y;
      }`,
    fragmentShader: `
      uniform float lightLevel, reveal; varying float belowHeader;
      uniform sampler2D lettering;
      uniform float preview, sweep;
      uniform vec3 ink, accent;
      uniform vec2 reflection;
      varying vec2 pane; varying vec3 eye;
      void main() {
        if (belowHeader < 0.) discard;
        vec2 p = (pane - .5) * vec2(1., .616);
        vec2 q = abs(p) - vec2(.469, .277);
        float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .031;
        if (d > 0.) discard;
        vec3 view = normalize(eye);
        float rake = 1. - abs(view.z);
        vec2 ray = pane + .47 * view.xy + reflection;
        // Reflections of two soft studio flags travel across the glass with the viewing angle.
        float field = ray.x + .37 * ray.y + .10 * sin(4.5 * ray.y + 1.3 * ray.x);
        float soft = exp(-8. * pow(abs(field - .82), 2.));
        float streak = exp(-95. * pow(abs(field - 1.02), 2.));
        float veil = ray.y + .26 * sin(3.3 * ray.x + .8 * ray.y) + .043 * sin(9. * ray.x);
        float ribbon = smoothstep(.49, .60, veil) * (1. - smoothstep(.60, .85, veil));
        float cool = exp(-12. * pow(abs(ray.x - .17 + .53 * ray.y), 2.));
        vec2 sampleGrid = pane * vec2(690., 426.);
        float etch = fract(sin(dot(floor(sampleGrid), vec2(12.9898, 78.233))) * 43758.5453) - .5;
        float grainWeight = 1. - smoothstep(.65, 1.6, max(fwidth(sampleGrid.x), fwidth(sampleGrid.y)));
        // The lettering sits behind the front glass and shifts laterally through a turn.
        vec2 parallax = vec2(view.x * .23 - reflection.x * .08, view.y * .018);
        vec2 center = vec2(.5, .5 + .13 * preview);
        vec2 printUV = .5 + (pane - center + parallax * (1. - preview)) / mix(1., .72, preview);
        float facing = gl_FrontFacing ? smoothstep(.24, .64, view.z) : 0.;
        float printAlpha = texture2D(lettering, vec2(printUV.x, .5 + .5 * clamp(printUV.y, .002, .998))).a * facing;
        vec3 color = ink * (.48 + .68 * soft) + accent * (.018 + .18 * streak + .14 * rake);
        color += ribbon * (.035 + .065 * cool) * mix(accent, vec3(.40, .49, .61), .38);
        color += vec3(.017, .021, .034) * cool;
        color *= 1. + etch * .15 * grainWeight;
        // The smoked back reflects a soft flag; the narrow bevel carries the brighter glint.
        if (!gl_FrontFacing) {
          color = ink * (.74 + .65 * soft) + accent * (.036 + .10 * streak + .055 * rake);
        }
        float plateAlpha = .76 + .11 * rake;
        if (gl_FrontFacing && preview > 0.) {
          color = mix(color, vec3(.006, .009, .018), preview * (.55 - .16 * pane.x));
          plateAlpha = mix(plateAlpha, .961, preview);
          if (sweep >= 0.) {
            float offset = pane.x + .30 * (1. - pane.y) - mix(-.25, 1.55, sweep);
            float rim = exp(-abs(offset) * 200.);
            float wash = exp(-abs(offset + .025) * 27.);
            color += (vec3(.67, .87, 1.) * rim + vec3(.32, .22, .53) * wash) * .53 * facing;
          }
          float details = texture2D(lettering, vec2(pane.x, pane.y * .5)).a;
          // Coverage is sampled before tone mapping. Keep narrow letter strokes crisp.
          printAlpha = mix(printAlpha, pow(printAlpha, 1.65), preview);
          printAlpha = max(printAlpha, pow(details, 1.85) * facing * smoothstep(.10, .95, preview));
        }
        color = mix(color, vec3(.79, .84, .83), printAlpha);
        float alpha = gl_FrontFacing ? mix(plateAlpha, 1., printAlpha) : .96;
        gl_FragColor = vec4(color * lightLevel, alpha * reveal);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const edgeGlass = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { accent, ceilingNdc, lightLevel, reveal, reflection },
    vertexShader: `
      uniform float ceilingNdc; varying float belowHeader;
      varying vec3 worldNormal; varying vec3 sight; varying vec3 edge;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        worldNormal = mat3(modelMatrix) * normal;
        edge = vec3(position.xy, (position.z - ${panelFront - panelDepth / 2}) / ${panelDepth});
        sight = cameraPosition - world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
        belowHeader = ceilingNdc * gl_Position.w - gl_Position.y;
      }`,
    fragmentShader: `
      uniform float lightLevel, reveal; varying float belowHeader;
      uniform vec3 accent;
      uniform vec2 reflection;
      varying vec3 worldNormal; varying vec3 sight; varying vec3 edge;
      void main() {
        if (belowHeader < 0.) discard;
        vec3 n = normalize(worldNormal);
        vec3 view = normalize(sight);
        vec3 reflected = normalize(reflect(-view, n) + vec3(reflection * 1.5, 0.));
        float strip = pow(max(0., dot(reflected, normalize(vec3(-.4,.75,.53)))), 8.);
        float silver = pow(max(0., dot(reflected, normalize(vec3(.75,.24,-.56)))), 14.);
        float bevel = .5 + .5 * n.y;
        float travel = edge.x + .31 * edge.y + .48 * reflected.x;
        float brushed = exp(-12. * travel * travel);
        vec3 rgb = accent * (.026 + .105 * bevel + .31 * strip)
          + vec3(.27, .30, .32) * (.75 * silver + brushed * (.17 + .62 * strip));
        // The smoked core and the polished lip remain distinct when the face turns edge-on.
        float core = 1. - smoothstep(.22, .47, abs(edge.z));
        rgb = mix(rgb, rgb * .42 + accent * .052, core);
        // Only the outer shoulder catches this fine reflection, on either face of the frame.
        vec2 cornerOffset = abs(edge.xy) - vec2(${0.5 - corner}, ${panelHeight / 2 - corner});
        float outline = length(max(cornerOffset, 0.)) + min(max(cornerOffset.x, cornerOffset.y), 0.) - ${corner};
        float pixel = max(fwidth(outline), .00025);
        float line = 1. - smoothstep(.0009, .0009 + pixel, abs(outline));
        line *= min(1., .0018 / pixel) * smoothstep(.40, .54, abs(edge.z));
        float fresnel = pow(1. - abs(dot(n, view)), 3.);
        vec3 glassEdge = mix(accent, vec3(.78, .91, .94), .68);
        rgb += glassEdge * line * (.12 + .25 * fresnel + .67 * strip + .55 * silver + .17 * brushed);
        float opacity = .60 + .18 * fresnel + .20 * max(line, strip);
        gl_FragColor = vec4(rgb * lightLevel, opacity * reveal);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const body = new THREE.Group();
  const rim = new THREE.Mesh(geometry.frame, edgeGlass);
  const face = new THREE.Mesh(geometry.face, glass);
  face.scale.set(1 - 2 * faceInset, panelHeight - 2 * faceInset, 1);
  face.position.z = panelFront - 0.003;
  body.add(rim, face);
  return {
    body,
    face,
    lightLevel,
    reveal,
    updatePreview(active: boolean, now: number) {
      if (engaged !== active) {
        engaged = active;
        changedAt = now;
        initialAmount = preview.value;
      }
      const elapsed = Math.max(0, now - changedAt);
      const t = Math.min(1, elapsed / 360);
      preview.value = THREE.MathUtils.lerp(initialAmount, Number(active), t * (2 - t));
      const phase = elapsed / 1300;
      sweep.value = active && phase < 1 ? phase * (1.5 - 0.5 * phase) : -1;
    },
    setLabel(label: string, teaser: string, action: string, compact: boolean) {
      ctx.clearRect(0, 0, surface.width, surface.height);
      ctx.font = `400 104px ${fontFamily}`;
      ctx.letterSpacing = "1px";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "white";
      ctx.fillText(label.toUpperCase(), surface.width / 2, 320, surface.width * 0.84);
      ctx.save();
      ctx.translate(0, 640);
      const fontSize = compact ? 55 : 30;
      ctx.font = `400 ${fontSize}px system-ui, sans-serif`;
      ctx.letterSpacing = "0px";
      const words = teaser.split(/\s+/);
      const wrap = (maxWidth: number) => {
        const lines: string[] = [];
        let line = "";
        for (const word of words) {
          const candidate = line ? line + " " + word : word;
          if (line && ctx.measureText(candidate).width > maxWidth) {
            lines.push(line);
            line = word;
          } else line = candidate;
        }
        if (line) lines.push(line);
        return lines;
      };
      const available = compact ? 866 : 750;
      let lines = wrap(available);
      if (lines.length > 1) {
        // Balance short teasers so a client name or the last word never sits alone.
        const count = lines.length;
        let low = ctx.measureText(teaser).width / count,
          high = available;
        while (high - low > 2) {
          const middle = (low + high) / 2;
          const candidate = wrap(middle);
          if (candidate.length > count) low = middle;
          else {
            high = middle;
            lines = candidate;
          }
        }
      }
      lines.forEach((text, index) => {
        ctx.fillText(text, 512, 385 + (index - (lines.length - 1) / 2) * fontSize * 1.23, 864);
      });
      ctx.font = `400 ${compact ? 42 : 24}px ui-monospace, monospace`;
      ctx.fillStyle = "#e4def7";
      ctx.fillText(action, 512, 548, 860);
      ctx.restore();
      lettering.needsUpdate = true;
    },
    dispose() {
      glass.dispose();
      edgeGlass.dispose();
      lettering.dispose();
    },
  };
}
