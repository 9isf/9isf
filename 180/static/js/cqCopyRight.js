document.write('<link rel="stylesheet" type="text/css" href="'+CopyRightcss+'">');

var logoPath = '/static.sdg-china.com/copyright/';
//var logoPath = '';
var subLogo = logoPath+'pic/cq/logo.jpg';

if(CopyRightcss.indexOf('black') != -1){
	subLogo = logoPath+'pic/cq/logo_black.jpg';
}

var _sdgCopyrightLink = '/www.shandagames.com/web/company/shulongzs.html';
var _sdgCopyrightHtml = '';
_sdgCopyrightHtml +=''

+'<div class="SDGCOPYRIGHT-wrap20130425">' 
+'	<div id="SDGCOPYRIGHT">'
//盛大游戏LOGO和合作媒体LOGO
+'		<div class="SDGCOPYRIGHT-logo" style="width:200px;">'
+'			<a href="#" target="_blank" title="官方网站" ><img src="images/logo.png"></a>'
+'		</div>'


//版权主体信息
+'		<div class="SDGCOPYRIGHT-con">'


//每个项目组自己的版权号
+'			<p>'
+'			<p>'
+'			<p>'
+'				<span class="SDGCOPYRIGHT-pr3">抵制不良游戏 拒绝盗版游戏 注意自我保护 谨防受骗上当 适度游戏益脑 沉迷游戏伤身 合理安排时间 </span>'
+'			</p>'

//公司统一的版权号
+'			<p>'
+'			</p>'
+'			<p class="SDGCOPYRIGHT-sdlogo">'
+'				<span class="SDGCOPYRIGHT-pr3">开发者信息：詹文福 版本：1.0 <a href="用户协议.txt" target="_blank" title="用户协议" > 用户协议 </a> <a href="隐私条款.txt" target="_blank" title="隐私条款" > 隐私条款 </a> </a></span>'

+'			</p>'
+'		</div>'
//右侧网络警察3个图标
+'		<div class="SDGCOPYRIGHT-priv">'
+'			<a href="/sh.cyberpolice.cn/infoCategoryListAction.do?act=initjpg" class="SDGCOPYRIGHT-priv1" target="_blank"></a>'
+'			<span>'
+'			</span>'
+'		</div>'

+'	</div>'
+'</div>'

document.write(_sdgCopyrightHtml);
