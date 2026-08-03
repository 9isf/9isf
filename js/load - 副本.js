/*!  Douglass.cn | (c) 2011, 2020 BC network technology co., LTD | QQ: 8543027  
*/

$(document).ready(function(){
	/*浮动条*/
	$("#Floatingbar").Floatingbar();
	/*游戏列表*/
	$("#GameList .center").gamelist();
	//不够一屏时，底部版本定位
	$.fn.fullscreen();
})
//判断是否足够一屏
$.fn.fullscreen=function(){
	var window_h	=	$(window).outerHeight(),
		top			=	0,
		resize		=	function(){
					if (top+height<window_h){
						if (!$("body").is(".copyright_bottom"))
						{$("body").addClass("copyright_bottom");}
						
					}else
					{
						if ($("body").is(".copyright_bottom")){
						$("body").removeClass("copyright_bottom");
						}	
					}
		},
		$copyright	=	$("#copyright"),
		height	=	$copyright.outerHeight(),
		top	=	$copyright.position().top;
		$(window).on("resize",function(){
			window_h	=	$(window).outerHeight();
			resize();
		});
		$(window).resize();
}




//游戏列表随机
$.fn.gamelist=function(){
	var _this	=this;
	if (_this.length==0){return;}
	
	

	
	
	//随机列表
	var method=function(arr){
			for(var i0=0,len=arr.length;i<len;i++){
				var a=parseInt(10);
				console.log(a)
				var temp=arr[a];
				arr[a]=arr[i];
				arr[i]=temp;
			}
			return arr;
				
		},
		createhtml=function(data){
			var html	=	"",
				intrhtml	=	"";
			$.each(data,function(index,val){
				intrhtml	=	"";
				$.each(val.game_intr,function(index2,val2){
					intrhtml+="<p>"+val2+"</p>"
					
				});
				html+='		<div class="games">'
                    +'		<a href="'+val.game_url+'"target="_blank" class="_go"></a>'
                    +'        <div class="photo">'
                    +'            <img src="'+val.game_pic+'" alt="description " />'
                    +'            <div class="_gameName"><img src="'+val.game_logo+'" alt=""></div>'
                    +'        </div>'
                    +'        <h4><span>'+val.game_ver+'</span><i class="icon_computer"></i>'+val.game_name+'</h4>'
                    +'        <div class="_text">'+intrhtml
                    +'        </div>'
                    +'        <a href="'+val.game_downurl+'" class="_btn_gamedown" target="_blank"><i class="homedown homedown2x1"></i>下载游戏 </a>'
                    +'        <a href="'+val.game_url+'" class="_btn_go" target="_blank"><i class="homedown homedown1x1"></i> 游戏功略</a> '
                    +' </div>'
			});
			return html+'<span class="clear"></span>';
		}
	var data=[
			  {
					game_name:"9isf原始探秘",
					game_logo:"bq/b1.png",
					game_pic:"bq/b1.png",
					game_ver:"五门派十种族超多技能",
					game_intr:["【版本介绍】版本有特色，内容非常多！玩法多，花样多",
					           "【开辟出五大门派分支,进而细分为十大种族，】",
					           "【从而衍生出150种不同成长路线，玄机暗藏，妙趣横生】",
					           "【开区时间】：三天一区，9点测试区，18点正式开放", ],
					game_url:"https://docs.qq.com/doc/DYlVjUFZnd3pWcWpa",
					game_downurl:"/DD/9isf原始探秘.ZIP"
					},		  
			{
					game_name:"9isf末日纪元",
					game_logo:"bq/b2.png",
					game_pic:"bq/b2.png",
					game_ver:"六大职业,三端互通,支持手机",
					game_intr:["【版本介绍】：铭文之语、套装、暗黑鉴定、铭文,钓等",
					           "【一个非常深度硬核的版本、体验从复古中究极进化快乐】",
					           "【充满随机性、融合暗黑2、DNF、MC设计和体验】",
					           "【开区时间】：三天一区，9点测试区，18点正式开放", ],
					game_url:"https://docs.qq.com/doc/DYlVMYmxEUnF4TURJ",
					game_downurl:"/DD/9isf末日纪元[新].ZIP"
					},
			{
					game_name:"9isf情缘复古",
					game_logo:"bq/b7.png",
					game_pic:"bq/b7.png",
					game_ver:"复古沉默",
					game_intr:["【版本介绍】版本有特色，内容非常多！玩法多，花样多",
					           "【复古沉默版本，长久耐玩,回忆感满满,超级好玩,】",
					           "【界面不花哨、装备不废眼、绝非快餐服】",
					           "【开区时间】：三天一区，9点测试区，18点正式开放", ],
					game_url:"https://docs.qq.com/doc/DYk1BUVJ5dWxRdkJH",
					game_downurl:"/DD/9isf情缘复古.ZIP"
					},
					{
					game_name:"9isf传奇176",
					game_logo:"bq/b5.png",
					game_pic:"bq/b5.png",
					game_ver:"复古，怀旧",
					game_intr:["【版本介绍】版本有特色，内容非常多！玩法多，花样多",
					           "【长久耐玩长,随机极品属性,套装属性,】",
					           "【界面不花哨、装备不废眼、绝非快餐服】",
					           "【开区时间】：一天一区，9点测试区，18点正式开放", ],
					game_url:"/DD/传奇176攻略.txt",
					game_downurl:"/DD/9isf传奇176.ZIP"
					},
					{
					game_name:"9isf初恋月卡",
					game_logo:"bq/b9.png",
					game_pic:"bq/b9.png",
					game_ver:"复古,月卡",
					game_intr:["【版本介绍】复古月卡，小极品+5、微元素+5、微BUFF",
					           "【长久耐玩,回忆感满满,超级好玩,】",
					           "【界面不花哨、装备不废眼、绝非快餐服】",
					           "【开区时间】：15天一区，9点测试区，18点正式开放", ],
					game_url:"https://docs.qq.com/doc/DYnpKVG9MdFRmWVdZ",
					game_downurl:"/DD/9isf初恋月卡.ZIP"
					},
					{
					game_name:"9isf魅影沉默",
					game_logo:"bq/b8.png",
					game_pic:"bq/b8.png",
					game_ver:"复古,特色",
					game_intr:["【版本介绍】版本有特色，内容非常多！玩法多，花样多",
					           "【长久耐玩,回忆感满满,超级好玩,】",
					           "【界面不花哨、装备不废眼、绝非快餐服】",
					           "【开区时间】：天天新区，9点测试区，18点正式开放", ],
					game_url:"https://docs.qq.com/doc/DYnNZcXZXeW5pSUx0",
					game_downurl:"/DD/9isf魅影沉默.ZIP"
					},
					{
					game_name:"9isf神灵战纪",
					game_logo:"bq/b10.png",
					game_pic:"bq/b10.png",
					game_ver:"复古,特色",
					game_intr:["【版本介绍】版本有特色，内容非常多！玩法多，花样多",
					           "【长久耐玩,回忆感满满,超级好玩,】",
					           "【界面不花哨、装备不废眼、绝非快餐服】",
					           "【开区时间】：天天新区，9点测试区，18点正式开放", ],
					game_url:"/DD/9isf神灵战纪.ZIP",
					game_downurl:"/DD/9isf神灵战纪.ZIP"
					},
			{
					game_name:"9isf光芒传奇",
					game_logo:"bq/b4.png",
					game_pic:"bq/b4.png",
					game_ver:"从复古到微变",
					game_intr:["【版本介绍】：仿盛大从复古到微变，一共六个大陆",
					           "【宝宝变异、鉴定、特效、经脉、连击、BUFF、元素、】",
					           "【马牌、战鼓、宝玉、神技、附魔、打孔、镶嵌、时装】",
					           "【开区时间】：天天新区，9点测试区，18点正式开放", ],
					game_url:"https://docs.qq.com/doc/DYlZxQ1ROZXdEWFRK",
					game_downurl:"/DD/9isf光芒传奇.ZIP"
					},
					{		
					game_name:"等待开放",
					game_logo:"bq/1.jpg",
					game_pic:"bq/1.jpg",
					game_ver:"长期版本[Q群：3358520]",
					game_intr:["【版本介绍】：长久、稳定",
					           "【开区时间】：新版本持续开发中...",
					           "【玩家福利】：加入QQ交流群在群内获得积分可兑换冲值礼包", ],
					game_url:"http://www.9isf.cn/",
					game_downurl:"http://www.9isf.cn/"
					},

				
					
					

				]
		if (data.length>1){
		data	=	method(data);
		}
		_this.html(createhtml(data));
};
//侧栏
$.fn.Floatingbar=function(){
	var self	=	this;
	if (self.length==0){return;}
	
	var $btn_close		=	self.find(".btn_close"),
		$btn_ewm		=	self.find(".btn_ewm"),
		$btn_backtop	=	self.find(".btn_backtop");
	//返回顶部
	$("body").on("click",$btn_backtop.selector,function(){
		$("html,body").animate({scrollTop:0},1000)
	return false;	
	});
	//二维码
	$('body').on("mouseenter",$btn_ewm.selector,function(){
		
		$(this).find('.ewm').css({"display":"block","right":"90%","opacity":0}).animate({"opacity":1,"right":"100%"},300);
		
	}).on("mouseleave",$btn_ewm.selector,function(){
		$(this).find('.ewm').animate({"opacity":0,"right":"90%"},300,function(){$(this).hide();});
	});
	
	//关闭
	$("body").on("click",$btn_close.selector,function(){
		
		self.stop(true,false).animate({"margin-right":"-44px"},300);
		return false;
	});
}
