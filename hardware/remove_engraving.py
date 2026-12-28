"""Remove only the seven-letter recessed marking on the original CAD pen holder."""
from pathlib import Path
import cadquery as cq
from OCP.BRepAdaptor import BRepAdaptor_Surface
import numpy as np
import struct,json
root=Path(__file__).parent
p=cq.importers.importStep(str(root/'CAD'/'upstream-p1s-pen-plotter.step')).solids().vals();old=p[1]
top=[f for f in old.Faces() if len(f.Wires())==8 and f.normalAt().z>.999][0]
z=BRepAdaptor_Surface(top.wrapped).Plane().Location().Z()
# This patch lies within the material immediately beneath the engraving; it does not change the outer envelope.
patch=cq.Solid.makeBox(5.9,39.6,.65,cq.Vector(-8.65,-59.2,z-.65));new=old.fuse(patch).clean();assert len(new.Solids())==1 and new.isValid();new=new.Solids()[0]
newtop=[f for f in new.Faces() if abs(f.Center().z-z)<1e-5 and f.normalAt().z>.999 and f.Area()>600];assert len(newtop)==1 and len(newtop[0].Wires())==1
bbox=lambda s: [getattr(s.BoundingBox(),k) for k in ('xmin','xmax','ymin','ymax','zmin','zmax')]
assert np.max(np.abs(np.array(bbox(new))-bbox(old)))<.001
removed=sum(t.Volume() for t in old.cut(new).Solids());assert removed<.0001
mount=cq.importers.importStep(str(root/'CAD'/'mount-assembly-coordinates.step')).solids().vals()[0];screw=p[0]
coll=lambda a,b:sum(s.Volume() for s in a.intersect(b).Solids())
# The new material is entirely above the screw envelope by direct geometric bounds;
# precise thread-intersection booleans are numerically sensitive, so do not claim a new screw fit test.
added=new.cut(old);ab=added.BoundingBox();sb=screw.BoundingBox()
assert ab.zmin>sb.zmax
report={'status':'CAD_REVIEW_ONLY','engraving_top_openings_before':len(top.Wires())-1,'engraving_top_openings_after':len(newtop[0].Wires())-1,'original_volume_mm3':old.Volume(),'modified_volume_mm3':new.Volume(),'original_material_removed_mm3':removed,'unchanged_bbox':True,'holder_mount_overlap_mm3':coll(new,mount),'engraving_fill_mount_overlap_mm3':coll(added,mount),'engraving_fill_above_screw_envelope_mm':ab.zmin-sb.zmax,'physical_fit_verified':False}
assert report['holder_mount_overlap_mm3']<1e-4 and report['engraving_fill_mount_overlap_mm3']<1e-4
print('PREVALIDATION',report,flush=True)
cq.exporters.export(new,str(root/'CAD'/'holder-no-text-assembly-coordinates.step'))
b=new.BoundingBox();isolated=new.translate((-(b.xmin+b.xmax)/2,-(b.ymin+b.ymax)/2,-b.zmin));name='02-drzalo-pisala-BREZ-NAPISA';stl=root/'STL-3-LOČENI-DELI'/(name+'.stl');cq.exporters.export(isolated,str(stl),tolerance=.025,angularTolerance=.12);cq.exporters.export(isolated,str(root/'CAD'/'individual-parts'/(name+'.step')))
# mesh closure check at a 1 µm coordinate grid
info=[];dt=np.dtype([('n','<f4',(3,)),('v','<f4',(3,3)),('attr','<u2')])
for f in sorted((root/'STL-3-LOČENI-DELI').glob('*.stl')):
 raw=f.read_bytes();n=struct.unpack_from('<I',raw,80)[0];assert n>0 and len(raw)==84+50*n
 a=np.frombuffer(raw,dtype=dt,offset=84)['v'];assert np.isfinite(a).all();v=np.round(a.reshape(-1,3)*1000).astype(np.int64);_,ix=np.unique(v,axis=0,return_inverse=True);tri=ix.reshape(-1,3);ed=np.sort(np.concatenate([tri[:,[0,1]],tri[:,[1,2]],tri[:,[0,2]]]),axis=1);_,counts=np.unique(ed,axis=0,return_counts=True);bad=int(np.sum(counts!=2));assert bad==0;info.append({'file':f.name,'triangles':n,'bad_edges_0p001mm_grid':bad})
report['STL']=info
assembly=cq.Assembly(name='ZMAJEVI_P1S_V4_3_PARTS_CAD_REVIEW');assembly.add(mount,name='01_MOUNT_INTEGRATED',color=cq.Color(.2,.63,.54));assembly.add(new,name='02_PEN_HOLDER_NO_TEXT',color=cq.Color(.93,.59,.22));assembly.add(screw,name='03_SEPARATE_SCREW',color=cq.Color(.64,.48,.86));assembly.save(str(root/'CAD'/'Zmajevi-v4-sestav-3-telesa.step'))
(root/'validation-v4.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report,indent=2))
