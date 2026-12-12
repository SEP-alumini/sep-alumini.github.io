function snapShot(b,e,p){
  this.b=new Array();
  this.e=new Array();
  this.p=new Array();
  this.returnB=returnB;
  this.returnE=returnE;
  this.returnP=returnP;
  for(i=0; i < 8; i++){
    this.b[i]=b[i];
    this.e[i]=e[i];
    this.p[i]=p[i];
  }
  function returnB(){ return this.b;}
  function returnE(){ return this.e;}
  function returnP(){ return this.p;}
  
}
function recordHistory(){
  this.istep=0;
  this.istepMaxLast=0;
  this.istepMax=0;
  this.istepit=istep_it;
  this.recordStep=recordStep2;
  this.goBackward=goBackward;
  this.firstFor=false;
  this.goForward=goForward;
  this.historyL=new Array();
  function istep_it(){
    return this.istep;
  }
  function recordStep2(b,e,p){
    if(this.firstFor) this.istepMax=this.istep;
    this.historyL[this.istep]=new snapShot(b,e,p);
    this.istep++;
    if(this.istep>this.istepMax) this.istepMax=this.istep;

  }
  function goForward(){
     if(this.istep<this.istepMax){
       this.istep++;
    }
     
        return [this.historyL[this.istep-1].returnB(),this.historyL[this.istep-1].returnE(),
      this.historyL[this.istep-1].returnP()];
    }
  function goBackward(){
      if(this.iStep!=1){
        this.istep--;
        this.firstFor=true;
      }

      return [this.historyL[this.istep-1].returnB(),this.historyL[this.istep-1].returnE(),
      this.historyL[this.istep-1].returnP()];
    
  }
}      
var toType = function(obj) {
  return ({}).toString.call(obj).match(/\s([a-zA-Z]+)/)[1].toLowerCase()
} 
function view_3d(st,images,pctx,pcty){
    this.mystage=st;
    this.images=images;
    this.images.addImageObj("top",10,10,200,200,true,false);
    this.images.addImageObj("side",210,210,200,200,false,false);
    this.images.addImageObj("front",10,210,200,200,false,false);
    this.parse_message=parse_3d_mesg;
    this.nimages=3;
    this.redraw=redraw_3d;
    this.update=update_3d;
    this.setCurrent=setCurrent3;
    this.saveMe=saveMe;
    this.pctx=pctx;
    this.pcty=pcty;
    this.atCorner=checkCorner;
    this.setCorner=setCorner;
    this.windowChange=windowChange;
    this.drawAll=drawAll;
    this.positionChange=positionChange;
    this.redrawFrame=new Array(false,false,false);
    
    this.cornerObj=new Kinetic.Polygon({
                   points:[20,30,40,50,60,70],
                   stroke: 'white',
                   strokeWidth:1
     })
    overLayer.add(this.cornerObj);
    this.images.images["top"].src="http://sep.stanford.edu/sep/bob/a.jpg";
    this.images.images["side"].src="http://sep.stanford.edu/sep/bob/a.jpg";
    this.images.images["front"].src="http://sep.stanford.edu/sep/bob/a.jpg";
    function windowChange(ax1,ax2){
        this.redrawFrame[0]=true;
        this.redrawFrame[1]=true;
        this.redrawFrame[2]=true;
     }
     function drawAll(){
       this.redrawFrame[0]=this.redrawFrame[1]=this.redrawFrame[2]=true;
       this.update();
     }
    function positionChange(ax1,ax2){
       if((ax1==0 && ax2==1) || (ax1==1 && ax2==0)){
          this.redrawFrame[1]=true; this.redrawFrame[2]=true;
       }
       else if((ax1==0 && ax2==2) || (ax1==2 && ax2==0)){
           this.redrawFrame[0]=true; this.redrawFrame[2]=true;
       }
       else if(((ax1==1 && ax2==2) || (ax1==2 && ax2==1))){
           this.redrawFrame[1]=true; this.redrawFrame[0]=true;
       }
                
     }
    function setCurrent3(){
       sliceView.resetSlices();
       sliceView.addSlice("top");
       sliceView.addSlice("front");
       sliceView.addSlice("side");
    }
    function checkCorner(x,y){
       distx=x-this.cornerx;
       disty=this.cornery-y;
       if(distx >=0 && distx <= 40 && disty >=0 && disty <=20) return true;
       return false;
    }
    function setCorner(x,y){
        this.cornerx=x;
        this.cornery=y;
        w=stage.getWidth();
        this.pctx=x/stage.getWidth();
        this.pcty=1.-y/stage.getHeight();
        this.cornerObj.setPoints([x,y,w,y,w,0,x,0]);
        this.redraw();
     }
    function parse_3d_mesg(myAr,beg){ 
      var cur_pos=8;  
       var todo=beg[0];
       if(todo==1){
          var nimages=beg[1];
          var szs=new Array();
          var bytearray=new Uint8Array(myAr)
          var szs=new Array();
          var szTotal=0;
          var imageNum=new Array();
          for(var i=0; i < nimages; i++){
              szs[i]=beg[2+i];
              szTotal+=szs[i];
              imageNum[i]=beg[2+nimages+i];
           }
           var test2=myAr.slice(8+nimages*4*6,8+nimages*4*6+szTotal);
      //     var reader = new FileReader();
     //      reader.addEventListener("loadend", function() {
             cur_pos=0;
             for(var i=0;i <nimages; i++){
                if(imageNum[i]==0){
                   var slice=test2.slice(cur_pos,cur_pos+szs[i]);
                   var blob=new Blob([slice], {type: "image/png"});
                   var imgSrc=URL.createObjectURL(blob);
                   images.images["front"].src=imgSrc;
                   //'data:image/jpg;base64,' +reader.result.substr(cur_pos,cur_pos+szs[i]);
                 }
                 else if(imageNum[i]==1){
                   var slice=test2.slice(cur_pos,cur_pos+szs[i]);
                   var blob=new Blob([slice], {type: "image/png"});
                   var imgSrc=URL.createObjectURL(blob);
                   images.images["side"].src=imgSrc;
           //          images.images["side"].src='data:image/jpg;base64,' +reader.result.substr(cur_pos,cur_pos+szs[i]);
                 }
                 else if(imageNum[i]==2){
                   var slice=test2.slice(cur_pos,cur_pos+szs[i]);
                   var blob=new Blob([slice], {type: "image/png"});
                   var imgSrc=URL.createObjectURL(blob);
                   images.images["top"].src=imgSrc;
               //      images.images["top"].src='data:image/jpg;base64,' +reader.result.substr(cur_pos,cur_pos+szs[i]);
                 }
                 cur_pos+=szs[i];
               }
                            overLayer.clear();

           slices["front"].drawPos();
            slices["top"].drawPos();
           slices["side"].drawPos();
           overLayer.draw();
       //      });
    //       reader.readAsArrayBuffer(myblob);                      
        }
      }
    function update_3d(){
      var ps=mypos.return_position_command();
      var nsliceD=0;
      var tmpMsg="";
      var slcUp="";
      if(this.redrawFrame[0]){
         nsliceD++;slcUp+="0::";
         xl=Math.round(slices["front"].ex-slices["front"].bx)
         yl=Math.round(slices["front"].ey-slices["front"].by)
         tmpMsg+=mypos.return_plot_command(0,1,false,false,xl,yl);
      }
      if(this.redrawFrame[1]){
         nsliceD++;slcUp+="1::";
         xl=Math.round(slices["side"].ex-slices["side"].bx)
         yl=Math.round(slices["side"].ey-slices["side"].by)
         tmpMsg+=mypos.return_plot_command(0,2,false,false,xl,yl);
      } 
      if(this.redrawFrame[2]){
           nsliceD++;slcUp+="2::";
           xl=Math.round(slices["top"].ex-slices["top"].bx)
           yl=Math.round(slices["top"].ey-slices["top"].by)
           tmpMsg+=mypos.return_plot_command(2,1,true,false,xl,yl);
      } 
      if(nsliceD>0){
          if(websocket.readyState==1)
            websocket.send("plot::"+user+"::"+dataset+"::"+nsliceD+"::"+colormaps[iColormap]+"::"+slcUp+ps+tmpMsg)
          else{
            create_web_socket()
          }
          doneView=false;
       }
       this.redrawFrame[0]=false;this.redrawFrame[1]=false;this.redrawFrame[2]=false;
      }
    function redraw_3d(){
       var wdth=this.mystage.getWidth();
       var hght=this.mystage.getHeight();
       var bx=wdth*.01;
       var ex=wdth*.99;
       var by=hght*.01;
       var ey=hght*.99;
       this.cornerx=.98*this.pctx*wdth+bx;
       this.cornery=.98*(1.-this.pcty)*hght+by;
       mouseLabel.setPosition(this.cornerx+5,by+10);
       touchLabel.setPosition(this.cornery+200,by+10);
       this.cornerObj.setPoints([this.cornerx,this.cornery,this.cornerx,0,
            wdth,0,wdth,this.cornery]);
       images.display=0;
       slices["top"].resize(2,1,bx,this.cornerx,by,this.cornery,true,false);
       slices["side"].resize(0,2,this.cornerx,ex,this.cornery,ey,false,false);
       slices["front"].resize(0,1,bx,this.cornerx,this.cornery,ey,false,false); 
       simp.setPosition(this.cornerx,this.cornery/2);
       controlLabel.setPosition(ex-80,by+10);       
       positionLabel.setPosition(ex-180,by+10);
       shareLabel.setPosition(ex-280,by+10);
      imageLayer.draw();
       overLayer.draw();
       controlLayer.moveToTop();
     }
    function saveMe(){
      stage= new Kinetic.Stage({
                  container: 'container',
                  width: 1000,
                  height: 800,
                  dragable: false
                });
            
                stage.setSize(window.innerWidth,window.innerHeight);
                
                stage.add(imageLayer);
                stage.add(overLayer);
                stage.add(contolLayer);
                setStageProp();
                 overLayer.draw();
                 imageLayer.draw();
              
              }
}
function activeSlices(){
  this.current=[];
  this.num=0;
  this.x=-1;
  this.y=-1;
  this.addSlice=addSlice;
  this.findSlice=findSlice;
  this.resetSlices=resetSlices;
  function addSlice(slc){
       this.current[this.num]=slc;
       this.num++;
   }
   function resetSlices(){
      this.num=0;
   }
   function findSlice(x,y){
      this.x=x;
      this.y=y;
      for(var i=0; i < this.num; i++){
        if(x >= slices[this.current[i]].bx && x<= slices[this.current[i]].ex &&
            y>=  slices[this.current[i]].by && y<= slices[this.current[i]].ey){
            return this.current[i];
        }
      }
      return 0;
    }
}
function niceNum(num){
  return num.toPrecision(6)  

}
function position(n1,n2,n3,n4,n5,n6,n7){
   this.n= new Array(n1,n2,n3,n4,n5,n6,n7);
   this.b= new Array(0,0,0,0,0,0,0);
   this.o= new Array(0,0,0,0,0,0,0);
   this.d= new Array(0,0,0,0,0,0,0);
   this.e= new Array(n1,n2,n3,n4,n5,n6,n7)
   this.label=new Array("None","None","None","None","None","None","None","None");
   this.p=new Array(n1/2,n2/2,n3/2,n4/2,n5/2,n6/2,n7/2);
   this.return_plot_command=return_plot_command
   this.return_pct=return_pct;
   this.setB=setB;
   this.setE=setE;
   this.setOs=setOs;
   this.setDs=setDs;
   this.setLabel=setLabel;
   this.updatePos=update_pos;
   this.fixAxis=fix_axis;
   this.updateBox=updateBox;
   this.moveView=moveView;
   this.setPosition=setPosition;
   this.setPositionLabel=setPositionLabel;
   this.resetBase=resetBase;
   this.recordIt=recordIt;
   this.goBack=goBack;
   this.goFor=goFor;
   this.ndim=3;
   this.return_position_command=return_position_command
   function goFor(){
      ret=myHistory.goForward();
      _b=ret[0];
      _e=ret[1];
      _p=ret[2];
      for(i=0; i < 8; i++){
        this.b[i]=_b[i];
        this.e[i]=_e[i];
        this.p[i]=_p[i];
      }
      view3d.drawAll();
   }
   function goBack(){
         ret=myHistory.goBackward();
      _b=ret[0];
      _e=ret[1];
      _p=ret[2];
      for(i=0; i < 8; i++){
        this.b[i]=_b[i];
        this.e[i]=_e[i];
        this.p[i]=_p[i];
      }
            view3d.drawAll();

   }
   function setLabel(iax,lab){
     this.label[iax]=lab;
   }
   function setDs(o1,o2,o3,o4,o5,o6,o7,o8){
     this.d[0]=o1;
     this.d[1]=o2;
     this.d[2]=o3;
     this.d[3]=o4;
     this.d[4]=o5;
     this.d[5]=o6;
     this.d[6]=o7;
     this.d[7]=o8;
   }
   function setOs(o1,o2,o3,o4,o5,o6,o7,o8){
     this.o[0]=o1;
     this.o[1]=o2;
     this.o[2]=o3;
     this.o[3]=o4;
     this.o[4]=o5;
     this.o[5]=o6;
     this.o[6]=o7;
     this.o[7]=o8;
     this.ndim=3;
   }
   function recordIt(){
      myHistory.recordStep(this.b,this.e,this.p);
   }
   function return_position_command(){
      x= this.p[0]+"::"+this.p[1]+"::"+this.p[2]+"::"+this.p[3]+"::"+this.p[4];
      x+="::"+this.p[5]+"::"+this.p[6]+"::";
      return x;
    }
   function return_pct(ax1,ax2){
      return [(this.p[ax1]-this.b[ax1])/(this.e[ax1]-this.b[ax1]),(this.p[ax2]-this.b[ax2])/(this.e[ax2]-this.b[ax2])];
    }
   function setPosition(iax,ival){
       this.p[iax]=ival;
       this.setPositionLabel();
   }
   function setB(iax,ival){
      if(ival<0) ival=0;
      this.b[iax]=ival;
    }
   function setE(iax,ival){
     if(ival >this.n[iax]) ival=this.n[iax];
     this.e[iax]=ival;
    }
   function moveView(ax1,ax2,oldP,newP){
      if(oldP[0] < 0.) oldP[0]=0;
      if(oldP[0]>1.) oldP[0]=1.;
      if(oldP[1] < 0.) oldP[1]=0;
      if(oldP[1]>1.) oldP[1]=1.;
      if(newP[0] < 0.) newP[0]=0;
      if(newP[0]>1.) newP[0]=1.;
      if(newP[1] < 0.) newP[1]=0;
      if(newP[1]>1.) newP[1]=1.;
      x1=this.b[ax1]+oldP[0]*(this.e[ax1]-this.b[ax1]);
      x2=this.b[ax1]+newP[0]*(this.e[ax1]-this.b[ax1]);
      y1=this.b[ax2]+oldP[1]*(this.e[ax2]-this.b[ax2]);
      y2=this.b[ax2]+newP[1]*(this.e[ax2]-this.b[ax2]);
      len1=this.e[ax1]-this.b[ax1];
      len2=this.e[ax2]-this.b[ax2];
      d1=x1-x2-windowShiftX;
      d2=y1-y2-windowShiftY;
      b1=this.b[ax1]+d1; e1=this.e[ax1]+d1;
      b2=this.b[ax2]+d2; e2=this.e[ax2]+d2;
      if(b1<0) { x=-b1; b1=0; e1=e1+x;}
      if(e1>this.n[ax1]){ x=e1-this.n[ax1]; e1=this.n[ax1];b1=b1-x;}
      if(b2<0) { x=-b2; b2=0; e2=e2+x;}
      if(e2>this.n[ax2]){ x=e2-this.n[ax2]; e2=this.n[ax2]; b2=b2-x;}
      windowShiftX+=b1-this.b[ax1];
      windowShiftY+=b2-this.b[ax2];
      this.b[ax1]=b1; this.b[ax2]=b2;
      this.e[ax1]=e1; this.e[ax2]=e2;
      this.p[ax1]=0.5*(b1+e1); this.p[ax2]=0.5*(b2+e2);
      view.update();
   }
   function updateBox(ax1,ax2,oldP,newP){
      if(oldP[0] < 0.) oldP[0]=0;
      if(oldP[0]>1.) oldP[0]=1.;
      if(oldP[1] < 0.) oldP[1]=0;
      if(oldP[1]>1.) oldP[1]=1.;
      if(newP[0] < 0.) newP[0]=0;
      if(newP[0]>1.) newP[0]=1.;
      if(newP[1] < 0.) newP[1]=0;
      if(newP[1]>1.) newP[1]=1.;
      x1=this.b[ax1]+oldP[0]*(this.e[ax1]-this.b[ax1]);
      x2=this.b[ax1]+newP[0]*(this.e[ax1]-this.b[ax1]);
      y1=this.b[ax2]+oldP[1]*(this.e[ax2]-this.b[ax2]);
      y2=this.b[ax2]+newP[1]*(this.e[ax2]-this.b[ax2]);
      if(x2<x1){ d=x1; x1=x2; x2=d;}
      if(y2<y1){ d=y1; y1=y2; y2=d;}
      this.b[ax1]=x1; this.e[ax1]=Math.min(this.n[ax1],x2+1);
      this.b[ax2]=y1; this.e[ax2]=Math.min(this.n[ax2],y2+1);
      if(this.p[ax1] < x1 || this.p[ax1]>= x2) this.p[ax1]=0.5*(x1+x2);
      if(this.p[ax2] < y1 || this.p[ax2]>= y2) this.p[ax2]=0.5*(y1+y2);
      view.update();
  }
   function resetBase(){
     for(var i=0; i < 8; i++){ 
         this.b[i]=0; this.e[i]=this.n[i]; this.p[i]=this.n[i]/2;
     }
     view.redrawFrame[0]=true;
     view.redrawFrame[1]=true;
     view.redrawFrame[2]=true;
     view.update();
  }
   function setPositionLabel(){
         positionText.setText("Z "+niceNum(this.p[0]*this.d[0]+this.o[0])+" "+this.label[0]+"\n"+
         "X "+niceNum(this.p[1]*this.d[1]+this.o[1])+" "+this.label[1]+"\n"+
         "Y "+niceNum(this.p[2]*this.d[2]+this.o[2])+" "+this.label[2]+"\n");
   
   
   }
   function update_pos(ax1,ax2,pos){
      this.p[ax1]=this.b[ax1]+pos[0]*(this.e[ax1]-this.b[ax1]);
      this.p[ax2]=this.b[ax2]+pos[1]*(this.e[ax2]-this.b[ax2]);
      this.setPositionLabel();

      view.update();
   }
   function fix_axis(iax){
      if(this.n[iax]==1) { 
        this.b[iax]=0; this.e[iax]=1;
        return;
       }
       while(this.e[iax]-this.b[iax] <2){
         if(this.b[iax]>1.0) this.b[iax]=this.b[iax]-1;
         else this.e[iax]=this.e[iax]+1;
       }
    }
   function return_plot_command(ax1,ax2,r1,r2,xl,yl){
      this.fixAxis(ax1);
      this.fixAxis(ax2);
      com=ax1+"::"
      if(!r1) com+=Math.round(this.b[ax1])+"::"+Math.round(this.e[ax1])+"::"
      else    com+=Math.round(this.e[ax1])+"::"+Math.round(this.b[ax1])+"::"
      com+=ax2+"::"
      if(!r2) com+=Math.round(this.b[ax2])+"::"+Math.round(this.e[ax2]);
      else    com+=Math.round(this.e[ax2])+"::"+Math.round(this.b[ax2]);
      com+="::"+xl+"::"+yl+"::"                            
      return com;
    }
}
function shareIt(){
  this.sendLabel=new Kinetic.Label({
        x: 800,
        y: 100,
         fill: 'black',
        text: "Share mine",
        opacity: 0.75,
        draggable: true
      });
     this.sendLabel.add(new Kinetic.Tag({
        fill: 'yellow'
      }));
     this.sendText=new Kinetic.Text({
        text: "Share Mine",
        fontFamily: 'Calibri',
        fontSize: 30,
        padding: 6,
        fill: 'black'
      });
    this.sendLabel.add(this.sendText);
  overLayer.add(this.sendLabel);

  this.shareMine=false;
  this.sharing="None";
  this.users=new Array();
  this.sendLabel.hide();
  this.shareRequest=new Array();
  this.shareText=new Array();
  /*
    positionLabel.on("mouseup touchend",function(e){
     if(!showPosition){
           positionText.setPosition(positionLabel.getPosition().x-5,positionLabel.getPosition().y+30);
             showPosition=true;
             positionText.show();
     }
     else{
          showPosition=false;
          positionText.hide();
     }
     controlLayer.draw();
  });
  */
  this.sendLabel.on("mouseup touchend",function(e){
     if(!sharing.shareMine){
          sharing.sendText.setText("Stop sharing")
         //  shareLabel.setPosition(shareLabel.getPosition().x-20,shareLabel.getPosition().y+30);
             sharing.shareMine=true;
             websocket.send("broadcast::"+user+"::"+dataset+"::true::");  
     }
     else{
          sharing.shareMine=false;
          sharing.sendText.setText("Share mine");
         websocket.send("broadcast::"+user+"::"+dataset+"::false::");  
     }
     overLayer.draw();
  });
  this.shareRequests=new Array();
  this.updateNames=updateNames;
  this.updatePositions=updatePosition;


   x=shareLabel.getPosition().x-5;
    y=shareLabel.getPosition().y+50
     for(var i=0; i < 10; i++){
        this.shareRequest[i]=new Kinetic.Label({
        x: x,
        y: y,
         fill: 'black',
        text: "Share mine",
        opacity: 0.75,
        draggable: true
      });
     this.shareRequest[i].add(new Kinetic.Tag({
        fill: 'yellow'
      }));
     this.shareText[i]=new Kinetic.Text({
        text: "  ",
        fontFamily: 'Calibri',
        fontSize: 16,
        padding: 6,
        fill: 'black'
      });
      y=y+40;
    this.shareRequest[i].add(this.shareText[i]);
   overLayer.add(this.shareRequest[i]);
   this.shareRequest[i].hide();
       this.shareRequest[i].on("mouseup touchend",function(e){
       inum=sharing.findNum(e);
         if(sharing.sharing!=sharing.users[inum]){
            sharing.shareText[inum].setText("Stop mirror")
               sharing.setStartMirror();
               sharing.sharing=sharing.users[inum];
               overLayer.draw();
         }
         else{
            sharing.setStopMirror();
            sharing.shareText[inum].setText(sharing.users[inum]);
            sharing.sharing="None";
            overLayer.draw();
          }
          
       });
 
    }




  function updatePosition(){
    x=shareLabel.getPosition().x-5;
    y=shareLabel.getPosition().y+30
    this.sendLabel.setPosition(x,y);
    for(i=0; i < 10; i++){
      y=y+40;
      this.shareRequest[i].setPosition(x,y);
    }
    for(i=this.users.length; i < 10; i++){ 
      this.shareRequest[i].hide();
    }
     overLayer.draw();
     overLayer.show();
  
  }
  function updateNames(nnum,users){
     this.users.length=0;
     this.updatePositions();
     for(i=0; i < users.length; i++){
       this.shareRequest[i].show();
       if(users[i]==sharing.sharing) this.shareText[i].setText("Stop mirror");
       else this.shareText[i].setText(users[i]);
       this.users[i]=users[i];
     }
     for(i=users.length; i < 10; i++){
       this.shareRequest[i].hide();
     }
    overLayer.draw();
  }
  this.setStartMirror=setStartMirror;
  this.setStopMirror=setStopMirror;
  function setStartMirror(){
    mirrorTimeout=setTimeout(mirrorMe,2000);
  }
  function setStopMirror(){
    clearTimeout(mirrorTimeout)
  }
  this.findNum=findNum;
  function findNum(e){
    y=e.offsetY;
    ybase=this.shareRequest[0].getPosition().y;
    inum=Math.round((y-(ybase+10))/40);
    return inum;
   }
  
};
function setupKinetic(){
   
  stage=new Kinetic.Stage({
                  container: 'container',
                  width: 800,
                  height: 600,
                  draggable: false
   });
   imageLayer=new Kinetic.Layer();
   overLayer=new Kinetic.Layer();
  // shareLayer=new Kinetic.Layer();
   box=new Kinetic.Polygon({
                   points:[5,5,5,10,10,5],
                   stroke: 'green',
                   strokeWidth:2
                });
   controlLabel = new Kinetic.Label({
        x: 750,
        y: 50,
        opacity: 0.75,
        draggable: true
      });
   controlLabel.add(new Kinetic.Tag({
        fill: 'yellow'
      }));
   controlLabel.add(new Kinetic.Text({
        text: 'Controls',
        fontFamily: 'Calibri',
        fontSize: 18,
        padding: 5,
        fill: 'black'
      }));
   positionLabel = new Kinetic.Label({
        x: 750,
        y: 50,
        opacity: 0.75,
        draggable: true
      });
   shareLabel= new Kinetic.Label({
        x: 750,
        y: 50,
        opacity: 0.75,
        draggable: true
        });
   positionLabel.add(new Kinetic.Tag({
        fill: 'yellow'
      }));
   positionLabel.add(new Kinetic.Text({
        text: 'Position',
        fontFamily: 'Calibri',
        fontSize: 18,
        padding: 5,
        fill: 'black'
      }));
   shareLabel.add(new Kinetic.Tag({
        fill: 'yellow'
      }));
   shareLabel.add(new Kinetic.Text({
        text: 'Share',
        fontFamily: 'Calibri',
        fontSize: 18,
        padding: 5,
        fill: 'black'
      }));
   touchLabel = new Kinetic.Label({
        x: 800,
        y: 100,
        opacity: 0.75,
        draggable: true
      });
   mouseLabel = new Kinetic.Label({
        x: 800,
        y: 100,
        opacity: 0.75,
        draggable: true
      });
   errorLabel = new Kinetic.Label({
        x: 100,
        y: 100,
        opacity: 0.75,
        draggable: true
      });
   positionText = new Kinetic.Text({
        x: 800,
        y: 100,
         fill: 'black',
        text: "THIS IS A TEXT",
        opacity: 0.75,
        draggable: true
      });
   touchLabel.add(new Kinetic.Tag({
        fill: 'yellow'
        }));
   touchLabel.add(new  Kinetic.Text({
 
        text: 'Touch-position\nDrag corner to resize views\nTwo finger pinch and zoom\nOne finger pan\nFlick along plane for movie\nThree finger change colermap',
        fontSize: 18,
        fontFamily: 'Calibri',
        fill: '#555',
        width: 380,
        padding: 20,
        align: 'center'
      }));
   mouseLabel.add(new Kinetic.Tag({
        fill: 'yellow'
        }));
   mouseLabel.add(new  Kinetic.Text({

        text: 'Single click- position\nDouble click- reset\nDraw rectangle to zoom\nGrab corner to resize views\nAdvance frame (f-front,s-Side,t-Top)\n"F,S,T -Backward frame\nCtrl f/F,s/S,t/T movies\nm-Change colormap\n Ctri-r (backward history) Ctrl-R forward histoey ',
        fontSize: 18,
        fontFamily: 'Calibri',
        fill: '#555',
        width: 380,
        padding: 20,
        align: 'center'
      }));
   errorLabel.add(new  Kinetic.Text({

        text: "YOU ARE NOT ALLOWED TO PERFORM THAT ACTION",
        fontSize: 54,
        fontFamily: 'Calibri',
        fill: '#555',
        width: 400,
        padding: 20,
        align: 'center'
      }));
   mouseLabel.hide();
   touchLabel.hide();
   errorLabel.hide();
   positionText.hide();
   controlLayer=new Kinetic.Layer();
   overLayer.add(box);
   simp=new Kinetic.Text({
                 x: 200,
                 y: 400,
                 fontSize: 20,
                 fontFamily: "Calibri",
                 text: "TEST1",
                 fill: 'green'
   });
   overLayer.add(simp);
   
}
function addStageFunctions(){
  controlLabel.on("touchend",function(e){

    if(!showControl){
      touchLabel.setPosition(controlLabel.getPosition().x-300,controlLabel.getPosition().y+20);
      touchLabel.show();
      showControl=true;
    }
    else{
       touchLabel.hide()
       showControl=false;
    }
    controlLayer.draw();
  });
    positionLabel.on("mouseup touchend",function(e){
     if(!showPosition){
           positionText.setPosition(positionLabel.getPosition().x-50,positionLabel.getPosition().y+30);
             showPosition=true;
             positionText.show();
     }
     else{
          showPosition=false;
          positionText.hide();
     }
     controlLayer.draw();
  });
  
    shareLabel.on("mouseup touchend",function(e){
     if(!showShare){
         getShareList();
         sharing.sendLabel.show();
         sharing.updatePositions();

 for(i=0; i < sharing.shareRequest.length;i++){ sharing.shareRequest[i].show();}
         overLayer.draw();
          showShare=true;
     }
     else{
          sharing.sendLabel.hide();
          for(i=0; i < sharing.shareRequest.length;i++){ sharing.shareRequest[i].hide();}
          showShare=false;
          clearTimeout(shareTimeout);
          overLayer.draw();
        
     }
  });
  controlLabel.on("mouseup",function(e){
     if(!showControl){
           mouseLabel.setPosition(controlLabel.getPosition().x-300,controlLabel.getPosition().y+20);

             showControl=true;
             mouseLabel.show();
     }
     else{
          showControl=false;
          mouseLabel.hide();
     }
     controlLayer.draw();
  });
  $(window).on('resize',function(){
    if(this.resizeTO) clearTimeout(this.resizeTO);
    this.resizeTO = setTimeout(function(){
    $(this).trigger('resizeEnd');
     },100);
  });
  $(window).on('resizeEnd orientationchange',function(){
    stage.setSize(window.innerWidth,window.innerHeight);
    view.redraw();
  });
  $('button').click(function(e) {
                    e.preventDefault();
                    view.resetBase();
                });
    controlLayer.add(touchLabel);
   controlLayer.add(mouseLabel);
   controlLayer.add(positionText);
   controlLayer.add(errorLabel);
   stage.add(controlLayer);
 //  stage.add(shareLayer);
   //shareLayer.draw();
   overLayer.add(controlLabel);
    overLayer.add(positionLabel);
    overLayer.add(shareLabel);

 }             
function create_web_socket(){
   websocket = new WebSocket('ws://zapad.stanford.edu:8000', 'data-server');
   var wait=0;
   websocket.onopen = function () {
      $('h1').css('color', 'green');
      websocket.send("info::"+user+"::"+dataset+"::");
   };
   websocket.onerror = function () {
       $('h1').css('color', 'red');
       blah=setTimeout(create_web_socket,500);
    };
   websocket.onmessage = function (event) {
      var cur_pos=8;
      var reader=new FileReader();
      if(firstReal){
        firstReal=false;
        stage.setWidth(window.innerWidth*.95);                     
        stage.setHeight(window.innerHeight*.95);
        view.redraw();
       }
      reader.addEventListener("loadend", function() {
      len=200;
      var beg=new Int32Array(reader.result,0,len);
      var begf=new Float32Array(reader.result,0,len);
      var todo=beg[0];
      if(todo==-1){
         errorLabel.moveToTop();
         errorLabel.show();
         controlLayer.draw();
      }
      if(todo==3){
        if(firstOpen) {
           mypos=new position(beg[1],beg[2],beg[3],beg[4],beg[5],beg[6],beg[7]);
           mypos.setOs(begf[9],begf[10],begf[11],begf[12],begf[13],begf[14],begf[15]);
           mypos.setDs(begf[17],begf[18],begf[19],begf[20],begf[21],begf[22],begf[23]);
           mypos.recordIt();
           icur=136;
           icur+=beg[25];
           for(i=0; i < 8; i++){
              var m=new Uint8Array(reader.result,icur,icur+beg[26+i]);
              var str="";
              for(j=0; j < beg[25+i]; j++){
               //  console.log(j+" "+m[j]+" "+String.fromCharCode(m[j]));
                 str+=String.fromCharCode(m[j]);
              }
               mypos.setLabel(i,str);
               icur+=beg[26+i];
           }
           mypos.setPositionLabel();
    
        }
        var ps=mypos.return_position_command()
         xl=Math.round(slices["front"].ex-slices["front"].bx)
         yl=Math.round(slices["front"].ey-slices["front"].by)

        var front=mypos.return_plot_command(0,1,false,false,xl,yl);
                 xl=Math.round(slices["side"].ex-slices["side"].bx)
         yl=Math.round(slices["side"].ey-slices["side"].by)
        var side=mypos.return_plot_command(0,2,false,false,xl,yl);
                 xl=Math.round(slices["top"].ex-slices["top"].bx)
         yl=Math.round(slices["top"].ey-slices["top"].by)
        var topc=mypos.return_plot_command(2,1,true,false,xl,yl);
        
        view.redraw();
        doneView=false;
        firstOpen=false;
        websocket.send("plot::"+user+"::"+dataset+"::3::"+colormaps[iColormap]+"::0::1::2::"+ps+front+side+topc);
      }
      

      if(todo==-9){
        bufMsg[beg[1]]=new partialBuf(beg.subarray(3),reader.result.slice(12),beg[2]);

        websocket.send("part::"+beg[1]+"::");
      }
      if(todo==-10){
        bufMsg[beg[1]].catBuf(reader.result.slice(8));
        websocket.send("part::"+beg[1]+"::");
      }
      if(todo==-11){
        bufMsg[beg[1]].catBuf(reader.result.slice(8));
        view.parse_message(bufMsg[beg[1]].buf,bufMsg[beg[1]].beg);
        bufMsg[beg[1]].clean();
      }
      if(todo==1){
      
           view.parse_message(reader.result,beg);
       }
     if(todo==50){
        nshares=beg[1];
        names=new Array()
        ipos=(2+nshares)*4;
        for(i=0; i < nshares; i++){
          var m=new Uint8Array(reader.result,ipos,ipos+beg[2+i]);
           var str="";
              for(j=0; j < beg[2+i]-1; j++){
                 str+=String.fromCharCode(m[j]);
              }
              ipos+=beg[2+i];
              names[i]=str;
        }
        sharing.updateNames(nshares,names);
     }
    
   });
                    reader.readAsArrayBuffer(event.data);

                  
                   }
}
function slice(image,imageObj,et,eb,el,er,r1,r2){
   this.et=et;
   this.eb=eb;
   this.el=el;
   this.er=er;
   this.r1=r1;
   this.r2=r2;
   this.image=image;
   this.imageObj=imageObj;
   this.resize=resize;
   this.drawPos=drawPos;
   this.findPt=findPt;
   this.repos=repos;
   this.bx=0;
   this.ex=0;
   this.by=0;
   this.ey=0;
   this.ax1=0;
   this.ax2=0;
   oldslice=0;
   this.postx=new Kinetic.Line({
      points: [0,1,1,1],
      Stroke: 'green',
      StrokeWidth: 2
    });
   this.posty=new Kinetic.Line({
       points: [0,0,300,300],
       Stroke: 'green',
       StrokeWidth: 2
    });
   this.bound=new Kinetic.Line({
      points: [0,1,1,1],
      Stroke: 'black',
      StrokeWidth: 2
    });
   imageLayer.add(imageObj);
   overLayer.add(this.postx);
   overLayer.add(this.posty);
   overLayer.add(this.bound);
   stage.add(imageLayer);
   stage.add(overLayer);
   var begx=0;
   var begy=0;
   function resize(ax1,ax2,bx,ex,by,ey,r1,r2){
     this.bx=bx+el;
     this.ex=ex-er;
     this.by=by+et;
     this.ey=ey-eb;
     this.ax1=ax1;
     this.ax2=ax2;
     this.imageObj.setSize(ex-bx-el-er,ey-by-et-eb);
     this.imageObj.setPosition(bx+el,by+et);
     this.bound.setPoints([bx,by,ex,by,ex,ey,bx,ey,bx,by]);
     this.drawPos();
    }
   function repos(){
       this.imageObj.setPosition(bx+el,by+et);
   }
}
function findPt(x,y){
   pct1=(y-this.by)/(this.ey-this.by);
   pct2=(x-this.bx)/(this.ex-this.bx);
   if(pct1<0.) pct1=0;
   if(pct2<0.) pct2=0.;
   if(pct1>1.) pct1=1.;
   if(pct2>1.) pct2=1.;
   if(this.r1) pct1=1.-pct1;
   if(this.r2) pct2=1.-pct2;
   f=new Array()
   f[0]=mypos.b[this.ax1]+pct1*(mypos.e[this.ax1]-mypos.b[this.ax1]);
   f[1]=mypos.b[this.ax2]+pct2*(mypos.e[this.ax2]-mypos.b[this.ax2]);
   return f;
}
function drawPos(){
  if(mypos){
     var pctt=mypos.return_pct(this.ax1,this.ax2);
     if(this.r1) pctt[0]=1.-pctt[0];
     if(this.r2) pctt[1]=1.-pctt[1];
     this.postx.setPoints([this.bx+this.el+(this.ex-this.bx-this.el-this.er)*pctt[1],
       this.by,this.bx+this.el+(this.ex-this.bx-this.el-this.er)*pctt[1],this.ey]);
     this.posty.setPoints([this.bx,this.by+this.et+(this.ey-this.by-this.et-this.eb)*pctt[0],
          this.ex,this.by+this.et+(this.ey-this.by-this.et-this.eb)*pctt[0]]);
   }
}
function my_images(){
   this.imageObj=[];
   this.images=[];
   this.rev1=[]
   this.rev2=[]
   this.addImageObj=addImageObj;
   this.nimages=0;
   this.display=0;
   function addImageObj(name,x,y,wdth,ht,r1,r2){
       this.images[name]=new Image();
       this.rev1[name]=r1;
       this.rev2[name]=r2;
       this.images[name].onload = function() {
          if (!(name  in slices)){
          images.imageObj[name] = new Kinetic.Image({
                          x: x,
                          y: y,
                          image: images.images[name],
                          width: wdth,
                          height: ht                          
                         });
                         slices[name]=new slice(images.images[name],
                          images.imageObj[name],1,1,1,1,images.rev1[name],images.rev2[name]);
                         images.nimages++;
                         if(images.nimages==view.nimages) create_web_socket();
                     }
          if(name==movieDir) { doneView=true;}
         imageLayer.draw();  controlLayer.draw();           
       }
   }
}
function partialBuf(be,bu,nz){
   this.beg=be;
   this.catBuf=catBuf;
   this.clean=zeroBuf;
   this.buf=new ArrayBuffer(nz);
   this.bufI=new Uint8Array(this.buf);
   this.bufI.set(new Uint8Array(bu), 0);
   this.addToBeg=addToBeg;
   this.nsz=nz;
   this.ndone=bu.byteLength;
   this.xx=3;
   function zeroBuf(){
     this.buf=[];
     this.beg=[];
   }
   function addToBeg(buf){
     this.beg=buf;
   }
   function catBuf(ar){

     this.bufI.set(new Uint8Array(ar),this.ndone);
     this.ndone+=ar.byteLength;
   }
}

function startMovie(iax,idir){
   movieStop=false;
   doneView=true;
   cancelMovie=setTimeout(stopMovie,5000);
   if(iax==0) { movieDir="top";}
   if(iax==1) { movieDir="side";}
   if(iax==2) { movieDir="front";}
   doMovie(iax,idir);
}
function doMovie(iMovieAx,iMovieDir){
   if(!doneView) {
        cancelMovieWait=setTimeout(function(){doMovie(iMovieAx,iMovieDir)},30);
       return;
   }
                 inew=mypos.p[iMovieAx]+iMovieDir;
                 if(inew<mypos.b[iMovieAx]) inew=mypos.e[iMovieAx]-1;
                 else if(inew>=mypos.e[iMovieAx]) inew=mypos.b[iMovieAx];
                 mypos.setPosition(iMovieAx,inew); 
                 if(iMovieAx==0) { view.redrawFrame[2]=true;}
                 if(iMovieAx==1) {  view.redrawFrame[1]=true;;}
                 if(iMovieAx==2) { view.redrawFrame[0]=true;}
                 view.update();
                 imovie++;
                 if(!movieStop){
                    cancelMovieFrame=setTimeout(function(){doMovie(iMovieAx,iMovieDir)},320);
                 }
                 else{
                                       movieDir=0;
                     imovie=0;
                        mypos.recordIt();

                }
              }
function simpleMove(iax,idir){
    inew=mypos.p[iax]+idir;
    if(inew<mypos.b[iax]) inew=mypos.e[iax]-1;
    else if(inew>=mypos.e[iax]) inew=mypos.b[iax];
    mypos.setPosition(iax,inew);
    if(iax==0) { view.redrawFrame[2]=true;}
    if(iax==1) {  view.redrawFrame[1]=true;;}
    if(iax==2) { view.redrawFrame[0]=true;}
    view.update();
        mypos.recordIt();

}
function encode (input) {
    var keyStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
    var output = "";
    var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
    var i = 0;

    while (i < input.length) {
        chr1 = input[i++];
        chr2 = i < input.length ? input[i++] : Number.NaN; // Not sure if the index 
        chr3 = i < input.length ? input[i++] : Number.NaN; // checks are needed here

        enc1 = chr1 >> 2;
        enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
        enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
        enc4 = chr3 & 63;

        if (isNaN(chr2)) {
            enc3 = enc4 = 64;
        } else if (isNaN(chr3)) {
            enc4 = 64;
        }
        output += keyStr.charAt(enc1) + keyStr.charAt(enc2) +
                  keyStr.charAt(enc3) + keyStr.charAt(enc4);
    }
    return output;
}
var notDClick=function(){
                  dblClick=false;
                }
var notClick=function(){
    iAmClick=false;
}
var notFlick=function(){
   iAmFlick=false;
}
var stopMovie=function(){
    movieStop=true;
    clearTimeout(cancelMovie);
        clearTimeout(cancelMovieWait);
    clearTimeout(cancelMovieFrame);

}
var drawTime=function(){
  timeToDraw=true;
}
var getShareList=function(){
  websocket.send("share::"+user+"::"+dataset+"::");
  shareTimeout=setTimeout(getShareList,delayShare);
}
var mirrorMe=function(){
  websocket.send("slave::"+user+"::"+dataset+"::"+sharing.sharing+"::"+"::");
  mirrorTimeout=setTimeout(mirrorMe,2000);
}
function resetIt(){
   mypos.resetBase();
   clearTimeout(cancelClick);
   clearTimeout(drawTimeout);
   dblClick=false;
   clearTimeout(dblTimeout);
   mypos.recordIt();
}
function doFlick(){
   if(oldSliceName!=0){
       var icur=0;
       var iax=0;
       var idir=1;
       if(Math.abs(fingerXCur[0]-fingerXStart[0]) > Math.abs(fingerYCur[0]-fingerYStart[0])){
           iax=oldSlice.ax2;
           if((fingerXCur[0] < fingerXStart[0]&& !oldSlice.r2) || 
             (fingerXCur[0]>fingerXStart[0] && oldSlice.r2) ) idir=-1;
       }
       else{
           iax=oldSlice.ax1;
           if((fingerYCur[0] < fingerYStart[0] && !oldSlice.r1)|| 
             (fingerYCur[0] > fingerYStart[0] && oldSlice.r1)) idir=-1;
       }
       imovie=0;
       setTimeout(drawTime,delayMovie);
       startMovie(iax,idir);
    }
}   
function zoomIn(){

  doneView=false;
  timeToDraw=false;

  drawTimeout=setTimeout(drawTime,delayDraw);
  distX2=Math.abs(fingerXCur[0]-fingerXCur[1]);
  distY2=Math.abs(fingerYCur[0]-fingerYCur[1]);
  scaleX=distX2/distX1;
  scaleY=distY2/distY1;
  pct1=twoP[0]/scaleY;
  pct2=twoP[1]/scaleX;

  a1=oldSlice.ax1; a2=oldSlice.ax2;
  mypos.setB(a1,two1[0]-mypos.n[a1]*pct1/2.);
  mypos.setE(a1,two1[0]+mypos.n[a1]*pct1/2.);
  mypos.setB(a2,two1[1]-mypos.n[a2]*pct2/2.);
  mypos.setE(a2,two1[1]+mypos.n[a2]*pct2/2.); 

  if(mypos.b[a1]<0) mypos.setB(a1,0); 
  if(mypos.b[a2]<0) mypos.setB(a2,0);
  if(mypos.e[a1]>mypos.n[a1]) mypos.setE(a1,mypos.n[a1]);
  if(mypos.e[a2]>mypos.n[a2]) mypos.setE(a2,mypos.n[a2]);

  view.windowChange(a1,a2);
  view.update();
}     
function drawBox(x1,y1,x2,y2){
    box.setStroke("green");
    box.setPoints([x1,y1,x2,y1,x2,y2,x1,y2]);
    overLayer.draw();
}
function clearBox(){
   box.setPoints([5,5,5,10,10,10]);
   box.setStroke("white");
}
function windowSlice(slc,x1,y1,x2,y2){
  oldP=[(y1-slc.by)/(slc.ey-slc.by),(x1-slc.bx)/(slc.ex-slc.bx)]
  newP=[(y2-slc.by)/(slc.ey-slc.by),(x2-slc.bx)/(slc.ex-slc.bx)]
  if(slc.r1){ oldP[0]=1.-oldP[0]; newP[0]=1.-newP[0];}
  if(slc.r2){ oldP[1]=1.-oldP[1]; newP[1]=1.-newP[1];}
  mypos.updateBox(slc.ax1,slc.ax2,oldP,newP);
  view.redrawFrame[0]=true;
  view.redrawFrame[1]=true;
  view.redrawFrame[2]=true;
  view.update();
}
function windowMove(slc,x1,y1,x2,y2){
     doneView=false;
     timeToDraw=false;
     drawTimeout=setTimeout(drawTime,delayDraw);
     oldP=[(y1-slc.by)/(slc.ey-slc.by),(x1-slc.bx)/(slc.ex-slc.bx)]
     newP=[(y2-slc.by)/(slc.ey-slc.by),(x2-slc.bx)/(slc.ex-slc.bx)]
     if(slc.r1){ oldP[0]=1.-oldP[0]; newP[0]=1.-newP[0];}
     if(slc.r2){ oldP[1]=1.-oldP[1]; newP[1]=1.-newP[1];}
     mypos.moveView(oldSlice.ax1,oldSlice.ax2,oldP,newP);
     view.redrawFrame[0]=true;
     view.redrawFrame[1]=true;
     view.redrawFrame[2]=true;
     view.update();
}
function position_update(m,x,y){
   var pctt=[(y-m.by)/(m.ey-m.by),(x-m.bx)/(m.ex-m.bx)]
   if(m.r1) pctt[0]=1.-pctt[0];
   if(m.r2) pctt[1]=1.-pctt[1];
   view.positionChange(m.ax1,m.ax2);
   mypos.updatePos(m.ax1,m.ax2,pctt);
}
function startTwoTouch(x,y){

   


    doneView=true;
  

    if(oldSliceName==curSliceName && oldSliceName!=0){

       mys=slices[oldSliceName];
       movieDir=oldSliceName
       twoC[0]=0.5*(x[0]+x[1]);
       twoC[1]=0.5*(y[0]+y[1]);

       two1=mys.findPt(twoC[0],twoC[1]);
       mypos.setPosition(mys.ax1,two1[0]);
       mypos.setPosition(mys.ax2,two1[1]);
       twoP[0]=(mypos.e[oldSlice.ax1]-mypos.b[oldSlice.ax1])/mypos.n[oldSlice.ax1];
       twoP[1]=(mypos.e[oldSlice.ax2]-mypos.b[oldSlice.ax2])/mypos.n[oldSlice.ax2];
       twoFinger=true;

       distX1=Math.abs(x[0]-x[1])
       distY1=Math.abs(y[0]-y[1]);

    }

}
function cycleColor(){
  iColormap++; if(iColormap==7) iColormap=0;
  view.redrawFrame[0]=true;
  view.redrawFrame[1]=true;
  view.redrawFrame[2]=true;
  view.update();    
}
function setKeyFunctions(){
  $(document).keydown(function(e) {
      stopMovie();
    e.preventDefault()
    var modifier=0;
    if(e.ctrlKey){
       if(e.shiftKey) modifier=3;
       else modifier=2;
     }
    else if(e.shiftKey) modifier=1;
    if(e.which == 70){ //f
        if(modifier==0) simpleMove(2,1);
        else if(modifier==1) simpleMove(2,-1);
        else if(modifier==2) startMovie(2,1);
        else if(modifier==3) startMovie(2,-1);
     }
     else if(e.which==82){//r
        if(modifier==2)  mypos.goBack();
        else if(modifier==3) mypos.goFor(); 
         }
     else if(e.which==83){//s
        if(modifier==0) simpleMove(1,1);
          else if(modifier==1) simpleMove(1,-1);
          else if(modifier==2) startMovie(1,1);
          else if(modifier==3) startMovie(1,-1);
         }
     else if(e.which==84){ //t
           if(modifier==0) simpleMove(0,1);
           else if(modifier==1) simpleMove(0,-1);
           else if(modifier==2) startMovie(0,1);
           else if(modifier==3) startMovie(0,-1);
         }
     else if(e.which==77){ //m
        cycleColor();
         }
  });
}
function setMouseFunctions(){
   stage.on("mousedown",function(e){
     stopMovie();
     mouseDown=true;
     e.preventDefault();
     oldTX=e.offsetX;
     oldTY=e.offsetY;
     iAmClick=true;
     timeToDraw=false;
     oldSliceName=sliceView.findSlice(e.offsetX,e.offsetY);
     if(oldSliceName!=0) oldSlice=slices[oldSliceName];
     cancelClick=setTimeout(notClick,delayClick);
     drawTimeout=setTimeout(drawTime,delayDraw);
     if(oldSliceName==0) {
         grabCorner=view.atCorner(oldTX,oldTY);
     } 
   });
   stage.on("mousemove",function(e){
      if(timeToDraw && mouseDown){
         timeToDraw=false;
         drawTimeout=setTimeout(drawTime,delayDraw);
         if(oldSliceName==0 && grabCorner){
           view.setCorner(e.offsetX,e.offsetY);
         }
         else if(oldSliceName!=0){
            newSliceName=sliceView.findSlice(e.offsetX,e.offsetY);
            if(newSliceName==oldSliceName) drawBox(oldTX,oldTY,e.offsetX,e.offsetY);
         }
       }
   })
   stage.on("mouseup",function(e){
     e.preventDefault();
     mouseDown=false;
     if(dblClick){
       setTimeout(resetIt,100);
       return;
     }
     dblClick=true;
     dblTimeout=setTimeout(notDClick,300);
     mouseDown=false;
     e.preventDefault();
     clearTimeout(cancelClick);
     clearTimeout(drawTimeout);
     clearBox();
     if(iAmClick){
        if(oldSliceName!=0){ 
         position_update(oldSlice,oldTX,oldTY);
        }
     }
     else{
                   dx=oldTX-e.offsetX;
           dy=oldTY-e.offsetY;
        newSliceName=sliceView.findSlice(e.offsetX,e.offsetY); 
        if(newSliceName==oldSliceName && oldSliceName!=0 && ((Math.abs(dx) >5 || Math.abs(dy)>5))){
          windowSlice(oldSlice,oldTX,oldTY,e.offsetX,e.offsetY)
        }
        else if(oldSliceName!=0)  position_update(oldSlice,oldTX,oldTY);
      }
      
                    mypos.recordIt();

  })
}
function calcFingersStart(e){
     var t1 =e.touches[0];
     var t2 =e.touches[1];
     var t3 =e.touches[2];
     var t4 =e.touches[3];
     var t5 =e.touches[4];
     if(t5) numFingersStart=5;
     else if(t4) numFingersStart=4;
     else if(t3) numFingersStart=3;
     else if(t2) numFingersStart=2;
     else numFingersStart=1;
     fingerXStart[0]=t1.clientX;
     fingerYStart[0]=t1.clientY;
     if(numFingersStart>1){
       fingerXStart[1]=t2.clientX;
       fingerYStart[1]=t2.clientY;
       clearTimeout(cancelClick);
       clearTimeout(cancelFlick);
       if(numFingersStart>2){
         fingerXStart[2]=t3.clientX;
         fingerYStart[2]=t3.clientY;
         if(numFingersStart>3){
           fingerXStart[3]=t4.clientX;
           fingerYStart[3]=t4.clientY;
           if(numFingersStart>4){
             fingerXStart[4]=t5.clientX;
             fingerYStart[4]=t5.clientY;
           }
         }
       }
     }
     oldSliceName=sliceView.findSlice(fingerXStart[0],fingerYStart[0]);
     if(oldSliceName!=0) oldSlice=slices[oldSliceName];
}
function calcFingersCur(e){
     var t1 =e.touches[0];
     var t2 =e.touches[1];
     var t3 =e.touches[2];
     var t4 =e.touches[3];
     var t5 =e.touches[4];
     if(t5) numFingersCur=5;
     else if(t4) numFingersCur=4;
     else if(t3) numFingersCur=3;
     else if(t2) numFingersCur=2;
     else numFingersCur=1;
     fingerXCur[0]=t1.clientX;
     fingerYCur[0]=t1.clientY;
     if(numFingersCur>1){
       fingerXCur[1]=t2.clientX;
       fingerYCur[1]=t2.clientY;
       if(numFingersCur>2){
         fingerXCur[2]=t3.clientX;
         fingerYCur[2]=t3.clientY;
         if(numFingersCur>3){
           fingerXCur[3]=t4.clientX;
           fingerYCur[3]=t4.clientY;
           if(numFingersCur>4){
             fingerXCur[4]=t5.clientX;
             fingerYCur[4]=t5.clientY;
           }
         }
       }
     }
        curSliceName=sliceView.findSlice(fingerXCur[0],fingerYCur[0]);
 
}
function setTouchFunctions(){
  stage.getContent().addEventListener('touchstart', function(e) {
     stopMovie();
     e.preventDefault();
     calcFingersStart(e);
     doneView=true;
     twoFinger=false;
     fingerXCur[0]=-9999;
     if(numFingersStart==3) cycleColor();
     if(numFingersStart==1){
       iAmClick=true;
       iAmFlick=true;
       windowShiftX=0;
       windowShiftY=0;
       cancelFlick=setTimeout(notFlick,delayFlick);
       cancelClick=setTimeout(notClick,delayClick);
       drawTimeout=setTimeout(drawTime,delayDraw);
       if(oldSliceName==0) {
           grabCorner=view.atCorner(oldTX,oldTY);
           return;
        } 
       movieDir=oldSliceName
     }
     else if(numFingersStart==2){
       drawTimeout=setTimeout(drawTime,delayDraw);
       if(!twoFinger) startTwoTouch(fingerXStart,fingerYStart);
     } 

  });
  stage.getContent().addEventListener('touchmove', function(e) {
    e.preventDefault();

   calcFingersCur(e);
    if(numFingersStart==1 && numFingersCur==2 && !twoFinger){
     startTwoTouch(fingerXCur,fingerYCur);
    }

    if(twoFinger && timeToDraw && doneView){

          zoomIn();

    }
    if(timeToDraw && numFingersCur==numFingersStart && numFingersStart==1){
       drawTimeout=setTimeout(drawTime,delayDraw);
       if(oldSliceName==0 && grabCorner)view.setCorner(t1.clientX,t1.clientY);
       else if(!iAmFlick && doneView&& oldSliceName!=0 && timeToDraw ){
          moveDraw=false;

          windowMove(oldSlice,fingerXStart[0],fingerYStart[0],fingerXCur[0],fingerYCur[0]);
        }
     }
   });
  stage.getContent().addEventListener('touchend', function(e) {
     e.preventDefault();
     clearTimeout(cancelClick);
     clearTimeout(cancelFlick);
     twoFinger=false;
     clearTimeout(drawTimeout);
     if(numFingersStart==1 && oldSliceName!=0){
       if(iAmClick){
        if( fingerXCur[0]>-1000){
          if(oldSliceName!=0){
           dx=fingerXCur[0]-fingerXStart[0];
           dy=fingerYCur[0]-fingerYStart[0];
           if((Math.abs(dx) <5 || Math.abs(dy)<5) ){ 
               position_update(oldSlice,fingerXStart[0],fingerYStart[0]);
           }
           else {
             doFlick();
           }
        }
         }
         else position_update(oldSlice,fingerXStart[0],fingerYStart[0]);
         }
        else if(iAmFlick){
            doFlick();
         }
      }
     else if(numFingersStart==2 && oldSliceName!=0 && doneView&& oldSliceName!=0 && timeToDraw){
        windowMove(oldSlice,fingerXStart[0],fingerYStart[0],fingerXCur[0],fingerYCur[0])
     }
    mypos.recordIt();

 });
}
function setControls(){
  setMouseFunctions();
  setTouchFunctions();
  setKeyFunctions();
}
   //Kinetic JS objects
   var stage;
   var imageLayer;
  // var shareLayer;
   var box;
   var controlLabel;
   var positionLabel;
   var shareLabel;
   var touchLabel;
   var mouseLabel;
   var errorLabel;
   var positionText;
   var controlLayer;
   var simp;
   
   
   //Main objects
   var myHistory=new recordHistory();
   var images=new my_images();
   var bufMsg=[];
   var mypos;
   var imageCreated=[]
   var slices=[]
   var sliceView=new activeSlices();
   var view3d;
   var view;
   var websocket;
 
   //Colormaps
   var colormaps=Array("greyscale","jet","cbl","cgsi","patriotic","ava","flag");
   var iColormap=0;

   //Helper variables for drawing
   var doneView;
   var movieDir=0;
   var showControl=false;
   var showPosition=false;
   var showShare=false;
   var firstReal=true;
   var firstOpen=true;
   var cornerSel=false;
   var imovie=0;
   var moveDraw;
   
   //Communication variable between events
   var oldSlice=0; 
   var oldSliceName;
   var curSliceName;
   var oldTX=0;
   var oldTY=0;
   var windowShiftX=0;
   var windowShiftY=0;
   var two1=new Array();
   var two2=new Array();
   var fingerXStart=new Array();
   var fingerYStart=new Array();
   var fingerXCur=new Array();
   var fingerYCur=new Array();
   var grabCorner=false;
   var mouseDown=false;
   var twoC=new Array();
   var twoP=new Array();
   var distX1;
   var distX2;
   var moveX;
   var moveY;
   var numFingersStart;
   var numFingersCur;
   var twoFinger;
   //Variables for waiting
   var delayDraw=120;
   var delayClick=100;
   var delayMovie=200;
   var delayFlick=600;
   var delayShare=3000;
   var iAmClick=true;
   var iAmFlick=true;
   var firstEvent=true;
   var movieStop=false;
   var dblClick=false;
   var timeToDraw=false; 
   var cancelMovie;
   var cancelMovieWait;
   var cancelMovieFrame;
   var sharing;


//Time to call some functions
     
   setupKinetic(); 
   view3d=new view_3d(stage,images,.5,.5);
   view=view3d;
   view.setCurrent();
   setControls();
   sharing=new shareIt();

   addStageFunctions();   

   simp.setText(user);
 
  
       



               
              
 
              
              
         
             
   

                
                

                                           
    
 
 

