from pathlib import Path
import cadquery as cq
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection
import numpy as np
r=Path(__file__).parent
old=cq.importers.importStep(str(r/'CAD'/'upstream-p1s-pen-plotter.step')).solids().vals()[1];new=cq.importers.importStep(str(r/'CAD'/'holder-no-text-assembly-coordinates.step')).solids().vals()[0]
fig=plt.figure(figsize=(10.5,5.1),facecolor='#f4f6fa');fig.text(.06,.91,'ZMAJEVI / P1S — brez napisa',size=22,weight='bold',color='#192b38');fig.text(.06,.845,'Pogled na zgornjo ploskev dejanskega CAD-modela',size=11,color='#516273')
for i,(s,title) in enumerate([(old,'PREJ'),(new,'ZDAJ')]):
 ax=fig.add_axes([.055+i*.47,.25,.43,.50]);top=[f for f in s.Faces() if f.normalAt().z>.9999 and abs(f.Center().z-25.39698795)<1e-5];main=max(top,key=lambda f:f.Area())
 def drawface(face,col):
  vs,fs=face.tessellate(.015,.07);pts=np.array([v.toTuple() for v in vs])[:,[1,0]]; ax.add_collection(PolyCollection(pts[np.array(fs)],facecolors=col,edgecolors='none',antialiased=False))
 drawface(cq.Face.makeFromWires(main.outerWire()),'#684c2f');
 for f in top:drawface(f,'#efa63c')
 ax.set_xlim(-66,-12);ax.set_ylim(14.8,-10);ax.set_aspect('equal');ax.axis('off');ax.set_title(title,fontsize=12,fontweight='bold',color='#192b38',loc='left')
fig.text(.06,.11,'Odstranjena je samo gravura. Nosilec in vijak ostajata nespremenjena.',size=11,color='#435365');fig.savefig(r/'Zmajevi-P1S-v4-brez-napisa.png',dpi=180,facecolor=fig.get_facecolor());plt.close(fig)
