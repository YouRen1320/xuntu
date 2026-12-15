import * as THREE from 'three'

function randomSequence() {
  let state = 2019
  return () => (state = Math.imul(1664525,state) + 1013904223 >>> 0) / 4294967296
}

function rectangle(x,z,w,d) {
  return [[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]
}

// Batch the entire block into one mesh. Wall gradient and roof insets make
// the silhouettes readable even when the scene spans a whole district.
function architecture() {
  const xyz = [], rgb = []
  function vertex([x,z],height,color) {
    xyz.push(x,height,z)
    rgb.push(color.r,color.g,color.b)
  }
  function slab(ring,y,h,roof,tint) {
    const contour = ring.map(([x,z])=>new THREE.Vector2(x,z))
    const cw = THREE.ShapeUtils.isClockWise(contour)
    for (const face of THREE.ShapeUtils.triangulateShape(contour,[])) {
      for (const i of face) vertex(ring[i],y+h,roof)
    }
    for (let i=0;i<ring.length;i++) {
      const a = ring[i], b = ring[(i+1)%ring.length]
      const dx = b[0]-a[0], dz = b[1]-a[1]
      const light = (cw ? -1 : 1) * (.44*dx-.89*dz) / (Math.hypot(dx,dz) || 1)
      const top = tint.clone().multiplyScalar(.83+.2*light)
      const base = top.clone().multiplyScalar(.74)
      vertex(a,y,base); vertex(b,y,base); vertex(b,y+h,top)
      vertex(b,y+h,top); vertex(a,y+h,top); vertex(a,y,base)
    }
  }
  function finish() {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(xyz,3))
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(rgb,3))
    return new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}))
  }
  return {slab,finish}
}

function paintRing(ctx,ring,x=0,y=0) {
  ctx.beginPath()
  for (const p of ring) ctx.lineTo(p[0]+x,p[1]+y)
  ctx.closePath()
  ctx.fill()
}

function withoutRepeat(ring) {
  const last = ring.at(-1)
  return ring.length && last[0]===ring[0][0] && last[1]===ring[0][1] ? ring.slice(0,-1) : ring
}

// Where the base map has no building data, use unlabelled clusters only
// over neutral land. Test the complete footprint against roads, parks,
// route segments and water before adding a building.
function landscape(sheet,width,height,paths,features,unit) {
  const rand = randomSequence()
  const blocks = features.buildings?.slice() || []
  const demo = blocks.length===0
  const trees = []
  // Keep sampling separate from the full-resolution map. Park polygons can
  // also contain paths and lakes, so preserve the original surface colours.
  const scale = Math.min(1,2048/Math.max(width,height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width*scale)
  canvas.height = Math.ceil(height*scale)
  const ctx = canvas.getContext('2d',{willReadFrequently:true})
  ctx.scale(scale,scale)
  ctx.drawImage(sheet,0,0,width,height)
  ctx.fillStyle = 'rgba(154,209,169,.24)'
  for (const park of features.parks || []) paintRing(ctx,park)
  ctx.lineWidth = unit*13
  ctx.strokeStyle = 'rgb(0,0,0)'
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const path of paths) {
    ctx.beginPath()
    for (const p of path) ctx.lineTo(...p)
    ctx.stroke()
  }
  const map = ctx.getImageData(0,0,canvas.width,canvas.height).data
  function sample(x,y) {
    const i = (Math.floor(y*scale)*canvas.width+Math.floor(x*scale))*4
    const r = map[i], g = map[i+1], b = map[i+2]
    if (g>r+9 && g>b+3 && g>125) return 'park'
    if (r>=186 && r<250 && Math.abs(g-r)<14 && Math.abs(b-r)<18) return 'land'
    return ''
  }
  function clear(x,y,w,d) {
    const nx = Math.max(5,Math.ceil(w*scale/2))
    const ny = Math.max(5,Math.ceil(d*scale/2))
    for (let i=0;i<=nx;i++) {
      for (let j=0;j<=ny;j++) {
        if (sample(x+w*(i/nx-.5),y+d*(j/ny-.5))!=='land') return false
      }
    }
    return true
  }
  const step = Math.max(unit*23,Math.sqrt(width*height/11000))
  if (demo) {
    for (let x=step/2;x<width-step/2;x+=step) {
      for (let z=step/2;z<height-step/2;z+=step) {
        if (rand()<.35) continue
        const w = step*(.39+.36*rand()), d = step*(.28+.25*rand())
        const cx = x+(.5-rand())*step*.21, cz = z+(.5-rand())*step*.37
        if (clear(cx,cz,w,d)) {
          blocks.push({ring:rectangle(cx,cz,w,d),height:unit*(6+rand()**2*24)})
        }
      }
    }
  }
  for (let i=0;i<18000 && trees.length<3600;i++) {
    const x = rand()*width, z = rand()*height
    if (sample(x,z)==='park') trees.push([x,z,(2.5+rand()*2.6)*unit])
  }
  return {blocks,trees}
}

export function makeCity(image,{mapSize,features,paths},unit,renderer) {
  const [width,height] = mapSize
  const scale = Math.min(1,Math.min(renderer.capabilities.maxTextureSize,4096)/Math.max(width,height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(width*scale)
  canvas.height = Math.round(height*scale)
  const ctx = canvas.getContext('2d')
  ctx.scale(scale,scale)
  ctx.drawImage(image,0,0,width,height)
  const {blocks,trees} = landscape(canvas,width,height,paths,features,unit)
  const result = new THREE.Group()
  const rand = randomSequence()
  const buildings = architecture()
  const roofs = [0xfafcfd,0xf2f7fb,0xffffff].map(c=>new THREE.Color(c))
  const walls = [0xc7d7e8,0xd7e1ea,0xc2d5dc].map(c=>new THREE.Color(c))
  ctx.fillStyle = 'rgba(52,74,106,.19)'
  for (const block of blocks) {
    const ring = withoutRepeat(block.ring)
    if (ring.length<3) continue
    // Exaggerate the vertical scale for legibility at district level.
    const h = THREE.MathUtils.clamp(block.height*1.9 || unit*11,unit*3,unit*55)
    paintRing(ctx,ring,h*.36,h*.23)
    paintRing(ctx,ring,h*.09,h*.06)
    const index = Math.floor(rand()*walls.length)
    buildings.slab(ring,0,h,roofs[index],walls[index])
    if (ring.length===4 && h>7*unit) {
      const inset = ring.map(([x,z],i)=>{
        const [bx,bz] = ring[(i+2)%4]
        return [x+(bx-x)*.36,z+(bz-z)*.36]
      })
      buildings.slab(inset,h,1.65*unit,roofs[0],walls[0])
    }
  }
  if (blocks.length) result.add(buildings.finish())

  if (trees.length) {
    const crowns = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,0),
      new THREE.MeshLambertMaterial({flatShading:true}),trees.length)
    const dummy = new THREE.Object3D()
    const colors = [0x6ab38c,0x91c5a0,0x70ba92,0x89bd80].map(c=>new THREE.Color(c))
    ctx.fillStyle = 'rgba(49,97,91,.18)'
    trees.forEach(([x,z,r],i)=>{
      dummy.position.set(x,r*.89,z)
      dummy.rotation.y = rand()*Math.PI
      dummy.scale.set(r,r*(1+rand()*.6),r)
      dummy.updateMatrix()
      crowns.setMatrixAt(i,dummy.matrix)
      crowns.setColorAt(i,colors[i%colors.length])
      ctx.beginPath()
      ctx.ellipse(x+r*.58,z+r*.5,r*1.2,r,.3,0,Math.PI*2)
      ctx.fill()
    })
    result.add(crowns)
  }
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = Math.min(8,renderer.capabilities.getMaxAnisotropy())
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map:texture}))
  ground.rotation.x = -Math.PI/2
  ground.position.set(width/2,0,height/2)
  result.add(ground)
  return result
}
