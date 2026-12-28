"""Three-part Zmajevi CAD study; original P1S geometry is a reference only."""
from pathlib import Path
import cadquery as cq
import numpy as np
import struct,json
root=Path(__file__).parent
p=cq.importers.importStep(str(root/'CAD'/'upstream-p1s-pen-plotter.step')).solids().vals(); p[4]=cq.importers.importStep(str(root/'CAD'/'aligned-spring-assembly-coordinates.step')).val()
assert len(p)==6 and all(s.isValid() for s in p)
def box(x0,x1,y0,y1,z0,z1):return cq.Solid.makeBox(x1-x0,y1-y0,z1-z0,cq.Vector(x0,y0,z0))
def coll(a,b):return sum(t.Volume() for t in a.intersect(b).Solids())
# Local joints bind the previously disconnected reference bodies; the spring's moving waves are unchanged.
bridges=[box(-12.5,0.0,-47.6,-39.2,2.1,4.3),box(0.0,12.5,12.0,13.4,11.4,23.2)]
# Slight inward change at the fixed stopper's base removes microscopic seam faces.
stop=p[2].translate((0,0,-0.05))
for b in bridges:
 assert max(coll(b,p[0]),coll(b,p[1]))<1e-5
# Join at the rear spring tab and stop. This fixes the upstream pivot — its function is not preserved.
main=p[3].fuse(bridges[0],p[5],stop,bridges[1],p[4]).clean()
print('mount:',len(main.Solids()),main.isValid(),main.Volume(),flush=True)
assert len(main.Solids())==1 and main.isValid(); main=main.Solids()[0]
new=[main,p[1],p[0]]
names=['01-mount-z-vzmetjo','02-drzalo-pisala','03-vijak-LOCENO']
report={'status':'CAD_REVIEW_ONLY','mount_solids':len(main.Solids()),'mount_valid':main.isValid(),'mount_holder_overlap_mm3':round(coll(main,p[1]),8),'mount_screw_overlap_mm3':round(coll(main,p[0]),8),'screw_holder_original_overlap_mm3':round(coll(p[0],p[1]),8),'stop_shift_z_mm':-0.05,'source_pivot_function_preserved':False,'spring_mechanical_behavior_verified':False,'physical_fit_verified':False,'parts':[]}
print('intersections:',report,flush=True)
assert report['mount_holder_overlap_mm3']<1e-4 and report['mount_screw_overlap_mm3']<1e-4
# Keep each individual file in a local coordinate frame (no assembled screw in STL).
meshdir=root/'STL-3-LOČENI-DELI'; meshdir.mkdir(exist_ok=True)
stepdir=root/'CAD'/'individual-parts';stepdir.mkdir(exist_ok=True)
def isolated(s):
 b=s.BoundingBox();return s.translate((-(b.xmin+b.xmax)/2,-(b.ymin+b.ymax)/2,-b.zmin))
def mesh_info(path):
 data=path.read_bytes();n=struct.unpack_from('<I',data,80)[0];assert n>0 and len(data)==84+50*n
 dt=np.dtype([('n','<f4',(3,)),('v','<f4',(3,3)),('attr','<u2')]);a=np.frombuffer(data,dtype=dt,offset=84)['v']
 assert np.isfinite(a).all(); v=np.round(a.reshape(-1,3)*1000).astype(np.int64);_,ix=np.unique(v,axis=0,return_inverse=True);f=ix.reshape(-1,3)
 ed=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[0,2]]]),axis=1);_,counts=np.unique(ed,axis=0,return_counts=True)
 return {'triangles':n,'nonmanifold_or_boundary_edges_at_0p001mm_grid':int(np.sum(counts!=2))}
for name,s in zip(names,new):
 s=isolated(s);stl=meshdir/(name+'.stl');cq.exporters.export(s,str(stl),tolerance=.025,angularTolerance=.12);cq.exporters.export(s,str(stepdir/(name+'.step'))); info=mesh_info(stl);report['parts'].append({'file':stl.name,**info});print(stl.name, info,flush=True)
a=cq.Assembly(name='ZMAJEVI_P1S_THREE_PART_CAD_REVIEW')
for s,n,c in zip(new,names,[(.20,.63,.54),(.93,.59,.22),(.64,.48,.86)]):a.add(s,name=n,color=cq.Color(*c))
a.save(str(root/'CAD'/'Zmajevi-v3-sestav-3-telesa.step'))
cq.exporters.export(main,str(root/'CAD'/'mount-assembly-coordinates.step'))
opt=root/'STL-OPTIONAL-PEN-LINERS';opt.mkdir(exist_ok=True)
for f in sorted((root/'CAD'/'liners').glob('*.step')):
 s=isolated(cq.importers.importStep(str(f)).val());out=opt/(f.stem+'.stl');cq.exporters.export(s,str(out),tolerance=.025,angularTolerance=.12);report['parts'].append({'file':out.name,**mesh_info(out)})
assert all(x['nonmanifold_or_boundary_edges_at_0p001mm_grid']==0 for x in report['parts'])
(root/'validation.json').write_text(json.dumps(report,indent=2)+'\n')
