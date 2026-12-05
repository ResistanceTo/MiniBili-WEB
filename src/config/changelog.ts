import { type ChangelogVersion, AppPlatform } from "./types";

export const changelog: ChangelogVersion[] = [
	{
		version: "先行版",
		build: 1069,
		date: "2026-12-05",
		updates: {
			feature: [
				"番剧支持自动连播：当前集播放完毕后自动播放下一集。可在「设置 › 播放与弹幕 › 自动播放下一 P」中关闭。",
				"Mini 播放器长按倍速支持锁定：长按时上滑可锁定 2 倍速，下滑恢复正常速度。",
				"全屏播放时支持双指切换画面比例：张开铺满屏幕，捏合恢复原始比例。",
			],
			improvement: [
				"自动连播切换到下一个视频时，不再弹出播放控件，改为在画面顶部提示即将播放的内容。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1068,
		date: "2026-12-03",
		updates: {
			feature: [
				"直播间可以直接关注主播了。关注之后点那颗按钮，还能设特别关注、分组、取消关注。",
				"直播间的聊天里能看到粉丝牌了，主播自己发的话会带「主播」标。",
				"直播间输入框右边多了「更多」，切清晰度、开关弹幕、分享直播间、复制链接都在这里。",
			],
			improvement: [
				"直播间的主播信息收成了一行（标题、多少人看过、播了多久），聊天区顶上那条「已连接」也去掉了，只有断线时才提示，聊天能多看几行。",
				"评论区滑动、加载更多更顺了；弹幕多的视频刚开播时也不会卡一下。",
				"用经典播放器时，关掉弹幕后更省电。",
				"特别大的动图只显示第一帧，免得把内存占满。",
				"做了一轮安全检查：私信和动态卡片上的链接现在只会打开网页，登录验证、视频线路的证书校验也更严了。",
			],
			bugfix: [
				"修复没有评论的视频，「暂无评论」掉在屏幕最底下，压在「写评论」栏上。",
				"修复横屏全屏看完退回来，评论有时被压扁，或者正文只显示一半。",
				"修复评论看到一半进全屏，退出后回到的不是原来的位置。",
				"修复退出登录或换账号后，上一个账号的收藏、动态、推荐还留在页面上。",
				"修复关掉「记录历史搜索」后，以前的搜索记录没有被清掉。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1067,
		date: "2026-11-30",
		updates: {
			feature: [
				"设置里可以直接看到效果了。改视频卡片样式、玻璃和壁纸、视频页的环境光、Mini 播放器的按钮时，上面就有一块预览，改一下当场就变，不用再退出去看。",
			],
			improvement: [
				"设置重新整理了一遍。视频卡片相关的选项都放进了新的「视频卡片」页，视频详情页相关的放进了新的「视频页」，底部标签单独一页。找不到原来的选项时，用设置顶上的搜索就能搜到。",
				"选「紧凑型单列」时，也可以自己决定卡片底部显示什么了。",
			],
			bugfix: [
				"修复选「紧凑型单列」时，封面上的弹幕数、播放量会被挤成两行。",
				"修复听视频时看评论，点开回复后屏幕最底下的字会叠在一起。",
				"修复点开评论回复时，偶尔还是会闪一下「暂无回复」。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1066,
		date: "2026-11-28",
		updates: {
			improvement: [
				"弹幕多的视频里，双击快进不会再误点到弹幕了。现在只有单独点一下弹幕才会出气泡。",
				"暂停后播放器收上去了，再切到「详情」或「评论」也会保持收起，不会又自己弹出来。",
			],
			bugfix: [
				"修复长按选中评论文字、拖动选择范围时，页面会跟着左右滑，甚至把回复面板滑走。",
				"修复在评论区看完图片返回，列表会上下跳一下。",
				"修复评论回复面板打开、关闭时卡顿。",
				"修复播放器收起后，「继续播放」和下面的「详情 / 评论」之间有一条很明显的分割线。",
				"修复点开评论回复时会先闪一下「暂无回复」。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1065,
		date: "2026-11-26",
		updates: {
			feature: [
				"视频、番剧暂停后往上滑详情或评论，播放器会跟着列表收起，能多看大半屏内容；滑回顶部或继续播放时自动展开。可以在「设置 · 播放器与弹幕 · 暂停时播放器随列表收起」里关掉。",
				"按住点赞一键三连。",
				"点画面上的弹幕可以点赞、复制、屏蔽发送者、举报，或撤回自己发的；如弹幕里写了时间（如 12:34）可以直接跳转。仅 Mini 播放器可用，可以在设置「点按弹幕时悬停」里关掉。",
				"横屏全屏新增「选集」「画质」面板。",
				"番剧、影视可以发弹幕、加入稍后再看了。",
				"稍后再看可以直接在视频页移出：加入后按钮变成「移出稍后再看」。",
				"UP 主空间的投稿页新增「播放全部」，长按视频可以「从这里开始连播」。",
				"关注 UP 主后，按钮变成菜单：特别关注、设置分组、查看关注时间、取消关注。",
				"下载页「已完成」按视频分组，同一个视频的多个分 P 折成一行；离线播放会记住看到哪里，下次接着播。",
				"直播间点聊天消息，可以查看主页、回复 @TA、复制。",
			],
			improvement: [
				"番剧、影视按设置里的默认清晰度起播，和普通视频一致（以前一律从 1080P 开始）。",
				"视频、番剧的评论回复改成只盖住评论区的面板，看回复时视频一直在；可以按住标题栏下拉或右滑关闭。",
				"按到视频卡片时就提前加载，打开视频更快。",
				"Mini 播放器横滑调进度时，手指往上移开可以取消；调亮度、音量时有刻度震动。",
				"页面加载很快时不再闪一下加载圈。",
				"用不了的画质写明「需要大会员」。",
			],
			bugfix: [
				"修复杜比视界、HDR 视频在 iPhone 上过曝、发白、偏青。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1064,
		date: "2026-11-21",
		updates: {
			feature: [
				"视频页「延伸样式」新增「光晕」：状态栏底下不再铺画面，只有从画面顶边往上晕开的光，越往上越淡。在「设置 · 播放器与弹幕 · 视频页氛围」里选，默认样式不变。",
			],
			improvement: [
				"视频环境光重做：光从画面边缘往四周晕开，颜色和紧挨着的画面对得上，范围更大、过渡更柔和。",
				"画面偏暗或带黑边时，浅色背景上不再出现一片灰影。",
				"竖屏视频的环境光只从画面本身发出，两侧黑边下面不再有光。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1063,
		date: "2026-11-20",
		updates: {
			feature: [
				"列表翻到底加载失败时，底部会出现「重试」，不用退出重进。支持首页、动态、搜索、分区、历史、收藏、稍后再看、关注 / 粉丝 / 黑名单、消息、我的订阅和 UP 主空间页面。",
				"iPhone Duo 外屏：视频详情页和直播间的返回、更多、点赞、投币、收藏、分享、发弹幕都排进系统右侧的竖向栏。",
			],
			improvement: [
				"从列表点开视频起播更快。",
				"加速翻页信息获取。",
				"图片按屏幕实际清晰度加载，iPad 上更省流量；拖动窗口大小时封面不再反复闪灰。",
				"下载的视频在后台也能接着下完，不用回到 App。",
				"关注、粉丝、黑名单列表下拉刷新失败时会提示。",
				"稍后再看添加、移除失败时的有精确提示。",
			],
			bugfix: [
				"修复 UP 主空间往下翻时一次加载失败，整页变成错误页的问题。",
				"修复 UP 主空间下拉刷新失败后，再往下翻内容重复或翻不动的问题。",
				"修复 UP 主空间搜索时切换排序，退出搜索后列表顺序混乱的问题。",
				"修复网络不稳时字幕一次没加载出来，之后这个视频一直没有字幕的问题。",
				"修复分区页翻页失败后点「重试」会清空已加载内容的问题。",
				"修复 iPad 开两个窗口时，一边切换页面另一边跟着变、登录页和提示两边同时弹出的问题（暂时不支持开第二个窗口）。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1062,
		date: "2026-11-15",
		updates: {
			feature: [
				"Apple Watch 版首页改成入口列表：推荐、搜索、稍后再看、历史记录、我的收藏都在第一屏，登录后最上面显示「继续观看」。",
				"Apple Watch 版视频列表里左滑一条就能加入稍后再看，详情页也有「稍后再看」按钮；在稍后再看里左滑可以移除。",
				"Apple Watch 版搜索会记住最近搜过的词。",
				"Apple Watch 版详情页的「播放」支持双指互点（Series 9 / Ultra 2 及以上）。",
			],
			improvement: [
				"Apple Watch 版打开就能用，不用再等「正在初始化」。",
				"Apple Watch 版视频列表一屏显示三条，滑到底自动加载下一页；封面加载更快、更省流量。",
				"Apple Watch 版详情页重新排版：播放按钮更大，简介默认收起。",
				"Apple Watch 版搜索框直接显示在页面顶部，不用下拉才看得到。",
				"在 iPhone 上登录、退出或换号后，Apple Watch 版会自动跟上；未登录时会提示可以直接在 iPhone 上登录。",
				"Apple Watch 版扫码登录打开就出二维码，二维码更大、更好扫。",
				"Apple Watch 版退出登录前会先确认，并说明 iPhone、iPad、Mac 上也会一起退出。",
			],
			bugfix: [
				"修复 Apple Watch 版点「播放」后卡住没反应的问题。",
				"修复 Apple Watch 版历史记录里看不到多 P 视频的问题。",
				"修复 Apple Watch 版稍后再看显示不全的问题。",
				"修复 Apple Watch 版按钮发灰、看起来像不能点的问题。",
				"修复 Apple Watch 版断网时已登录却显示成未登录的问题。",
				"修复 Apple Watch 版英文界面下部分文字仍显示中文的问题。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1060,
		date: "2026-11-15",
		updates: {
			improvement: [
				"搜索出结果后，滑动列表就会收起键盘，不用再点键盘上的「搜索」。",
				"「我的」页右上角的消息未读角标换成系统样式。",
			],
			bugfix: [
				"修复英文界面下动态页顶部的分类名称显示不全的问题。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1059,
		date: "2026-11-15",
		updates: {
			improvement: [
				"视频页「更多」菜单按用途分组。",
				"搜索框右侧的关闭按钮现在总是回到搜索历史页，不管当时是在输入还是已经出了结果。",
			],
			bugfix: [
				"修复从视频页返回时，视频画面和状态栏交界处出现一条细线的问题。",
				"修复长按沉浸式卡片时，封面和文字之间隐约有一条细线的问题。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1058,
		date: "2026-11-14",
		updates: {
			improvement: [
				"视频详情页延伸到状态栏的画面可以选样式：清晰倒影、渐进模糊、整体模糊（设置 · 播放器与弹幕 · 视频页氛围）。",
				"视频「更多」菜单里的稍后再看、下载视频、听视频改为横排按钮。",
				"没有评论时，评论页顶部不再重复显示提示。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1057,
		date: "2026-11-14",
		updates: {
			feature: [
				"Mini 播放器顶栏新增「下一个」按钮：有分 P、合集或播放队列时出现。",
				"Mini 播放器顶栏新增「章节」按钮。",
			],
			improvement: [
				"视频详情页顶部的状态栏模糊。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1056,
		date: "2026-11-13",
		updates: {
			feature: [
				"添加视频章节支持。",
				"弹幕屏蔽：可以隐藏滚动 / 顶部 / 底部 / 彩色弹幕，按等级智能屏蔽，添加屏蔽词（支持正则），并同步哔哩哔哩账号里的屏蔽词。",
				"合并重复弹幕：4 秒内内容相同的弹幕合并成一条，显示为「内容 ×N」。",
				"弹幕速度可以调节。",
				"自己发的弹幕带边框标识。",
				"全屏独立亮度：开启后，全屏时调过的亮度会被记住，下次全屏自动使用，退出全屏恢复系统亮度（设置 · 播放器与弹幕）。",
				"直播间开着小窗时离开页面，小窗继续播放，点「还原」回到直播间（Mini 播放器）。",
				"支持和 Mac 版接力：看到一半换设备接着看。",
			],
			improvement: [
				"视频详情页延伸到状态栏的画面改为渐进模糊，越往上越模糊。",
				"动态里转发的视频、番剧、直播可以直接点开，点原作者进入 TA 的空间。",
			],
			bugfix: [
				"修复发出弹幕后看不到自己刚发的那一条，重新进入视频也看不到。",
				"修复看完消息后，「我的」页的未读角标要下拉刷新才消失。",
				"修复动态页的视频封面和配图发糊。",
				"修复动态里转发的合集视频点了没反应。",
				"修复视频详情页做返回手势或上滑回桌面时，「详情 / 评论」切换栏的文字出现重影。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1055,
		date: "2026-11-12",
		updates: {
			feature: [
				"多 P 视频会接着上次看的那一 P、从上次的进度继续播。",
				"视频暂停很久后再播放，或播放中途出错时，会自动重新连接并回到原来的位置，不用退出重进。",
				"UP 主空间滑动时头像和名字添加过渡动画。",
				"更换 App 图标的交互升级（参考 https://playstats.party）。",
				"联合投稿的视频在详情页显示创作团队。",
			],
			improvement: [
				"视频线路出错时自动切到备用线路。",
				"番剧加载失败时显示原因，可以直接重试。",
				"视频加载失败后点「重试」，重试的是当前这一个，并回到出错时的位置。",
				"视频、番剧详情页在播放和暂停时减少了不必要的界面刷新。",
				"视频线路默认改为腾讯云，没有手动选过线路的会自动切换。",
			],
			bugfix: [
				"修复番剧页点开评论里的头像或链接再返回，画面一直黑。",
				"修复番剧快速连点两集，播的不是最后点的那一集，或提示无法播放。",
				"修复视频详情还没加载出来时点赞、关注，播放器上会弹出错误。",
				"修复底部弹幕被挤到画面中间；弹幕多的时候顶部、底部弹幕整条不显示。",
				"修复Mini 播放器：点进度条有时跳不到点的位置。",
				"修复Mini 播放器：快进后进度条往回跳一下，连续双击快进少跳一次。",
				"修复Mini 播放器：横着拿手机全屏时，点旋转键没有反应。",
				"修复长按沉浸式卡片时，预览里封面下方有一条白线。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1054,
		date: "2026-11-08",
		updates: {
			feature: [
				"动态页的视频、番剧卡片改成沉浸式卡片的样子：封面在上，下面是标题、播放量、弹幕数和时长。",
				"进入直播间默认选最高清晰度，有 2K 时直接用 2K，不用再手动切换；HDR 跟随「设置 · 视频源与画质 · 直播优先 HEVC/HDR」，开着时进房就选 HDR 里最高的一档。",
			],
			improvement: [
				"沉浸式卡片的「标题行数」挪到「设置 · 首页与推荐 · 沉浸式卡片」，一直显示，首页和动态页共用。",
				"首页沉浸式卡片的标题字号调小，和「紧凑型双列」一致。",
				"沉浸式卡片选两行标题时，只有一行的标题贴着下面的 UP 主一行。",
			],
			bugfix: [
				"修复沉浸式卡片在 iPhone 双列时（如首页「热门」），UP 主名字被挤得不显示。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1053,
		date: "2026-11-08",
		updates: {
			feature: [
				"新增「沉浸式卡片」样式在「设置 · 布局与导航 · 视频卡片样式」里选择。",
				"沉浸式卡片的标题默认显示一行，可以在「设置 · 首页与推荐 · 卡片信息」里改成两行。",
				"看过的直播会记入历史记录，和官方客户端一样；隐身模式下不记录。",
			],
			improvement: [
				"iPad 顶部标签栏的「搜索」改成放大镜图标，固定在最右侧。",
				"补全部分翻译。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1052,
		date: "2026-11-07",
		updates: {
			improvement: [
				"iPad 视频页左右分栏时去掉中间的分隔线，环境光可以一直铺到评论栏。",
				"iPad 等宽屏上，动态页的视频卡片重新显示标题。",
			],
			bugfix: [
				"修复动态页排成三列时（如 iPad Pro）滑动掉帧。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1051,
		date: "2026-11-07",
		updates: {
			feature: [
				"直播间可以选 HDR 画质了（如「2K 极清 (HDR 高帧率)」），清晰度名称和官方客户端一致。开着「直播优先 HEVC/HDR」时，进直播间默认播放 HDR。",
			],
			improvement: [
				"动态页卡片更精简：去掉「已关注」按钮和「投稿视频」角标，和视频标题重复的文字不再显示。",
				"iPad 等宽屏上，动态页按宽度自动排成多列，多列时视频只显示封面。",
				"从视频页滑动返回首页时，顶部切换栏跟着手指淡入，不再一下子冒出来。",
				"视频页环境光更流畅。",
			],
			bugfix: [
				"修复Mini 播放器播完后再点播放（包括锁屏、控制中心、耳机），不会从头开始。",
				"修复直播选了 HDR 但放不了时，自动切回普通画质，不再一直报错。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1050,
		date: "2026-11-06",
    updates: {
      feature: [
        "直播间也能用 Mini 播放器了，跟随设置里的「播放器」。",
				"视频详情页新增环境光，默认开启，可以在「设置 · 播放器与弹幕 · 视频页氛围」里关掉，或换风格（柔和 / 影院 / 绚彩）。",
				"动态正文里的表情显示成表情图，不再是文字。",
      ],
			improvement: [
				"直播暂停后再播放，直接回到最新的直播画面。",
				"直播聊天会自动跟随最新消息。",
				"直播页换上壁纸背景，主播卡片和聊天面板改成玻璃样式，主播卡片显示直播状态。",
				"iPhone 横放时直播间改成左右分栏）；转屏时直播画面不再重新加载。",
				"评论页从屏幕左边缘右滑可以直接返回上一页，从中间右滑仍是切回详情。",
			],
			bugfix: [
				"修复直播暂停一会儿再播放，有时画面会一直卡住不动的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1049,
		date: "2026-11-01",
		updates: {
			bugfix: [
				"修复评论卡片高度不对、正文压到操作按钮上的问题",
				"修复部分评论区加载更多时出错的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1048,
		date: "2026-11-01",
		updates: {
			improvement: [
				"首页和动态页优化左右滑动交互",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1047,
		date: "2026-10-31",
		updates: {
			improvement: [
				"视频页支持左右滑动切换 详情/评论",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1046,
		date: "2026-10-30",
    updates: {
      feature: [
        "画中画开着时离开视频页，小窗会继续播放；点小窗的「还原」直接回到这个视频，不用重新加载。（Mini 播放器）",
				"iPad 或 iPhone 接外接键盘时支持快捷键操作，按住 ⌘ 可以查看全部快捷键。",
				"在画面上左右滑动快进时，会显示目标位置的画面预览；滑满一屏的幅度随视频长短变化，短视频不再一滑就到头，长视频也不用滑好几次。"
      ],
			improvement: [
				"切换清晰度时画面不再黑一下。",
				"长按 2 倍速只在播放时生效，暂停时长按不会再把视频播起来；2X 提示移到画面上方，不挡画面。",
				"连续双击快进/快退会累加秒数（+20s、+30s）。",
				"左侧上下滑动调亮度时会显示亮度条。",
				"打开播放器菜单时，控件不会自动收起。",
				"控件收起后不再刷新进度条，播放更省电。",
			],
			bugfix: [
				"修复看完视频返回后，偶尔底部 Tab 栏消失、再点视频没有反应的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1045,
		date: "2026-10-27",
		updates: {
			improvement: [
				"优化视频页返回到首页时顶部控件和页面状态",
				"优化发弹幕/评论弹窗交互",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1044,
		date: "2026-10-26",
    updates: {
      feature: [
        "分P / 合集的视频支持批量缓存：点「下载视频」后可以一次选多集，已经缓存过或正在下载的集会标出来，同时最多下 3 个。",
				"播放已缓存的视频时，播完会自动接着放下一个已缓存的视频，不用再退回下载管理。顺序、列表循环、随机按设置里的「播放模式」来。"
      ],
			improvement: [
				"搜索结果里的视频卡片支持长按菜单，和首页一样可以查看 UP 主、添加到稍后再看、拉黑 UP 主。",
				"视频详情页简介里的标签行去掉两端的渐隐，标签滑动时直接从简介卡边框处出入。",
				"",
			],
			bugfix: [
				"修复进直播间后马上返回，App 偶尔会闪退的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1043,
		date: "2026-10-24",
		updates: {
			improvement: [
				"iPad 横屏模式下点开视频详情页交互",
			],
			bugfix: [
			  "修复iPad 上 Mini 播放器全屏时，左边的侧边栏还露着的问题",
				"修复iPad 竖着拿时点全屏没反应、转到横屏也不自动全屏问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1042,
		date: "2026-10-23",
		updates: {
			bugfix: [
			  "用 Mini 播放器时，从动态页点开的视频、或者在详情页里一层层点进去的页面，滑动返回不了，现在可以了。",
				"滑动返回时，上一页顶部的工具栏不会再一下子整条冒出来，会跟着手指慢慢显示",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1041,
		date: "2026-10-22",
		updates: {
			improvement: [
				"Mini 播放器新增「裁剪铺满」：全屏播放时，在右上角「…」→「画面比例」里可以选「原始比例」「裁剪铺满」「拉伸铺满」。",
				"视频详情页的合集 / 分 P 入口改成圆角矩形，和其他卡片统一。",
				"BGM 不再单独占一行，收进简介标签行的最前面，用主题色标签显示，支持长按复制歌名。",
				"简介里的标签较多时，标签行两端改为渐隐，不再被生硬截断。",
				"动态页「全部」的图标跟随设置里选的 App 图标变化。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1040,
		date: "2026-10-20",
		updates: {
			improvement: [
				"使用Mini播放器时，详情页采用沉浸模式",
				"视频详情页顶部导航栏收起画质切换和弹幕开关按钮",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1039,
		date: "2026-10-18",
		updates: {
			improvement: [
				"选了单列样式后，在 iPad 等宽屏上也保持单列，不再自动变成多列（多列时卡片高度对不齐）；想随屏幕变多列可以选双列样式。",
			],
			bugfix: [
  			"设置了视频 CDN（比如腾讯云）后，打开视频有时还要转圈很久：以前起播前会顺带试一遍接口给的其他线路，要等最慢的那条回来才开始播；现在哪条先好就用哪条，视频本身始终走你选的 CDN。",
  			"番剧不受「视频 CDN」设置影响，一直走默认线路：现在番剧和普通视频一样按设置选线路。",
  			"缓存（下载）视频也按「视频 CDN」设置选线路。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 7,
		date: "2026-10-16",
		updates: {
			feature: [
				"搜索：视频、UP 主、番剧、影视、直播、专栏，支持筛选、搜索历史和热搜",
				"分区浏览",
				"番剧与影视：详情、选集、追番，播放时会记住进度并自动播下一集",
				"直播：原生播放，可选清晰度，显示实时弹幕",
				"专栏：原生阅读，支持图片、代码、链接和文字缩放",
				"UP 主空间：投稿、动态、合集，支持搜索和排序",
				"消息中心：私信（双栏）、回复我的、@我、收到的赞、系统通知，带未读提示",
				"评论：表情和图片、楼中楼回复，发送失败会保留草稿",
				"播放：字幕、侧栏弹幕（可发送）、续播、播放队列和分 P 连播，以及系统「正在播放」",
				"资料库：收藏、历史、稍后再看支持批量管理",
				"个人页：显示关注、粉丝、动态数，提供资料库快捷入口",
			],
			improvement: [
				"视频和内容可以在独立窗口中打开，每个窗口有自己的导航",
				"菜单快捷键：⌘1–4、⌘6 切换页面，⌘F 搜索，⌘R 刷新，⌘L 打开链接",
				"支持粘贴或拖入 B 站链接直接打开",
				"可选：显示在菜单栏、开机自动启动",
			],
			bugfix: [
				"视频封面比例不对、看起来被压扁的问题",
				"浅色模式下侧栏白色弹幕看不清的问题",
				"列表封面改为按显示尺寸加载，更省流量、滚动更顺",
			],
		},
		platforms: [AppPlatform.macOS],
	},
	{
		version: "先行版",
		build: 1038,
		date: "2026-10-16",
		updates: {
			bugfix: [
				"部分专栏文章内容不全：更新日志这类文章「新增」「改进」等小节下面的列表、引用和链接现在能完整显示。",
				"未登录时部分直播间资料加载失败。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1037,
		date: "2026-10-16",
		updates: {
			improvement: [
				"Mini播放器：画质、音质和播放设置合并到右上角的「…」菜单，底部不再单独放设置按钮。",
				"Mini播放器：旋转屏幕按钮回到右下角，横屏、竖屏位置一致；底部 4 个自定义按钮不变。",
			],
			bugfix: [
				"英文界面下「画质」「播放速度」「拉伸显示」显示成中文。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1036,
		date: "2026-10-15",
		updates: {
			improvement: [
				"Mini播放器横屏全屏时，可以锁定控件。",
				"视频详情页的「评论」后面直接带上评论数。",
				"Mini播放器布局改版，底部控件合并为一行。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1035,
		date: "2026-10-13",
		updates: {
			improvement: [
				"横屏全屏时，设置按钮左边加了倍速按钮，不用再进设置菜单。",
				"「我的」页新增「下载管理」入口。",
				"下载管理：失败的任务会显示原因，可以直接「重试」；左滑删除已下载的视频前会先确认；编辑时点整行就能选中，垃圾桶删除按钮只在编辑时出现。",
				"视频和番剧详情页：标题、系列、选集、简介、演员和制作信息各自放进卡片，",
				"首页影视的海报卡片和视频卡片样式统一。",
				"历史记录里的直播可以直接点进直播间；暂时打不开的类型会给出提示。",
				"评论底栏点评论数可以回到评论顶部。",
			],
			bugfix: [
  			"Mini 播放器左侧的 4 个按钮有时和设置里选的不一样。",
  			"评论回复面板里点视频链接，会在面板里再套一个详情页。",
  			"分享面板点「拷贝」会拷出标题、乱码、封面三条内容；现在只拷一条「【标题】 链接」。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1034,
		date: "2026-10-10",
		updates: {
			improvement: [
				"扫码登录更省事：二维码下面可以直接「保存到相册」和「打开哔哩哔哩」，不用自己截图再切 App。",
				"设置里搜索后，点结果会直接跳到那一项并高亮；搜索框改为一直显示，不用先下拉。",
				"断网时各页面会马上提示，不再转 20 秒才报错。",
				"评论里的 BV 号在当前页面直接打开，不再跳到首页。",
				"不感兴趣、稍后再看、收藏、拉黑等操作失败时，会显示具体原因；请求被风控拦截时有单独提示。",
				"从后台回到 App 后，第一次加载偶尔失败的情况会自动重试一次。"
			],
			bugfix: [
				"修复：没有网络时启动 App 会显示成未登录；现在保持登录状态，网络恢复后自动加载。",
				"修复：首页不在底部 Tab 里时，从外部链接打开视频没有反应。",
				"修复：下载暂停一段时间或切换网络后再继续会失败，甚至卡在「合并失败」；现在会自动换新的下载地址。之前已经卡住的任务需要删除后重新下载。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1033,
		date: "2026-10-09",
		updates: {
			improvement: [
				"视频详情页不进全屏也能调倍速：Mini 播放器的小窗控件里新增了倍速按钮。",
				"发弹幕按钮的位置可以自选：留在底部操作栏，或放到「详情 / 评论」切换的右侧（设置 → 播放器与弹幕 → 弹幕）。",
				"播放器的「正在加载」换成画面中间的玻璃小窗，不再把画面整块盖黑，加载时也能操作播放器。",
				"动态详情、文章详情往上滑时，内容会从顶部栏下面透过去，和其他页面一致。",
			],
			bugfix: [
				"修复：开着空降助手时，视频结尾正好是要跳过的片段会卡在「正在加载」、无法返回，只能杀掉 App。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1032,
		date: "2026-10-07",
		updates: {
			improvement: [
				"私信支持撤回：长按自己 2 分钟内发出的消息可以撤回；对方撤回后会显示提示。",
				"私信里的表情显示为图片，别人分享的视频、专栏、直播显示为卡片，点开直接进对应页面。",
				"私信里的网址和 BV 号可以直接点开。",
				"长按消息可以复制。",
				"消息页的分类改为顶部一排按钮（私信、回复我的、@我、收到的赞、系统通知），未读数直接显示在上面，切换时有过渡。",
				"私信会话页重做：消息贴底显示，同一个人连续发的消息归为一组，点标题进对方主页。",
				"会话打开时会自动收到对方的新消息，不用退出重进。",
				"发消息后立即显示，键盘不再收起，可以连续发送。",
				"私信列表更紧凑，一屏能看到更多会话。",
				"回复、@、赞、系统通知的卡片整张可点，并跟随「玻璃样式」设置。"
			],
			bugfix: [
				"修复：私信列表不显示时间。",
				"修复：「我的」页消息图标不显示私信未读数。",
				"修复：英文界面下消息分类仍显示中文。",
				"修复：分享面板里点「存储图像」闪退。"
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1031,
		date: "2026-10-06",
		updates: {
			bugfix: [
				"修复：Mac 上把窗口隐藏或最小化一会儿后，App 被系统关掉、再点开要重新启动的问题。"
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1030,
		date: "2026-10-05",
		updates: {
			improvement: [
				"适配 iPad 大屏：视频详情页在宽屏横放时左右分栏，左边是播放器和简介，右边评论常驻，不用在「详情 / 评论」之间来回切换。",
				"动态页在宽屏下改为多列瀑布流，卡片按各自内容的高度排列；动态详情页宽屏时正文和评论左右分栏。",
				"iPhone Duo 展开后同样使用分栏布局，外屏保持原来的样子。",
				"转屏或缩放窗口时，播放不中断，评论不会重新加载，评论和动态列表停在原来的阅读位置。",
				"设置页的选项补充英文和繁体中文翻译。"
			],
			bugfix: [
				"修复：全屏播放时切到别的 App 或回到桌面再回来，画面变成竖屏、要点两下旋转才能回到全屏的问题。",
				"修复：全屏播放时把手机倒过来（充电口朝上），画面自动翻回竖屏的问题。",
				"修复：iPad 转屏或缩放窗口后，评论文字压到操作按钮上、或评论下方空出一截的问题。",
				"修复：评论里的表情偶尔一直显示成 [doge] 这类文字的问题。"
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1029,
		date: "2026-09-24",
		updates: {
			improvement: [
				"补充繁体中文和支持英文。Apple Watch 和 Safari 扩展同步支持。",
				"番剧详情页新增底部常驻操作栏（点赞、投币、收藏、分享），和普通视频详情页一致。",
				"详情页滑动简介或评论时，内容从「详情 / 评论」切换栏下方渐隐经过，不再被生硬截断；滚动边缘效果跟随「主题与背景」里的设置。",
				"查看评论回复的面板去掉标题，顶部改为透明，回复从「关闭」按钮下方渐隐经过。",
				"分区页选择「铺成一行」时，分区栏改为透明，视频封面可以从下方透出。",
				"详情页的视频标签改为彩色文字加描边，去掉底色；番剧的地区、风格标签同步调整。",
				"播放详情页去掉导航栏里被挤成省略号的标题；右上角三个按钮的间距收紧。",
				"视频首帧出来之前保持加载状态，不再只显示一块黑屏；播放中缓冲时也会显示加载状态。",
				"未登录时隐藏首页、动态、分区、搜索里无法使用的按钮和搜索栏；动态页未登录时也会显示标题和壁纸。",
				"登录失效时，首页和动态页改为引导重新登录，不再显示点了也没用的「重试」。",
				"搜索类型栏会自动滚到当前选中的类型，比如从链接直接打开专栏搜索时。"
			],
			bugfix: [
				"修复退出视频详情页后声音还会继续响 1–2 秒的问题。",
				"修复连续打开两个视频时，前一个视频在后台自动播放的问题。",
				"修复搜索结果里出现专栏时偶发闪退的问题。",
				"修复番剧页的选集按钮只显示出一半的问题。",
				"修复Mini 播放器（含观影模式）用手势调节音量时从 0 开始的问题。",
				"修复无玻璃样式下，简介区域和动态页「最常访问」栏显示异常的问题。",
				"修复分区页横向分区栏多出一块背景的问题。",
				"修复偶尔退出详情页后声音一直不停、再打开一个视频会两路声音同时播放的问题；番剧和直播页同步修复。",
				"修复回桌面、画中画、锁屏时不能自动连播下一P的问题。",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1027,
		date: "2026-09-21",
		updates: {
			improvement: [
				"未登录时，首页、动态、分区、搜索、消息页可以直接点「登录」；需要登录的操作会引导去登录",
				"提示条在弹出面板上方也能看到，连续提示不再互相覆盖",
				"刷新结果按实际情况提示，失败会显示原因",
				"点赞立即响应，失败自动恢复并提示；投币失败时面板保留，可以直接重试",
				"震动反馈区分成功与失败",
				"再次点击首页/动态/分区：先回到顶部，已在顶部再点才刷新（可在「布局与导航」改回双击）",
				"长按视频卡片：拉黑 UP 主需要确认，负向操作单独分组",
				"清晰度、筛选、排序等菜单改用系统样式",
				"视频详情页聚合菜单新增「音质」；弹幕开关用图标颜色表示状态",
				"听视频页的「关注」可以点击",
				"「无玻璃」样式下内容区不再使用玻璃；液态玻璃、超透明样式不变",
				"链接、标签、关注按钮等跟随主题色",
				"列表首次加载显示卡片占位",
				"开屏图片可以点击跳过",
				"Mini播放器支持首页转场动画",
				"设置支持搜索",
				"设置、关于页保留底部标签栏",
				"「播放器与弹幕」设置重新分组",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1026,
		date: "2026-09-19",
		updates: {
			improvement: [
				"添加多个页面的文章内容兼容",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1025,
		date: "2026-09-16",
		updates: {
			improvement: [
				"添加Safari扩展",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1020,
		date: "2026-09-15",
		updates: {
			improvement: [
				"听视频添加定时关闭菜单",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1019,
		date: "2026-09-14",
		updates: {
			improvement: [
				"听视频页去掉进度条圆点，并修掉菜单闪烁",
				"优化画质和音质的图标",
				"弹幕和评论保存草稿",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1018,
		date: "2026-09-12",
		updates: {
			improvement: [
				"播放队列支持按需分页加载",
				"听视频记录到历史",
				"听视频支持连播预取、锁屏切歌、打断续播和倍速保持",
				"没有外部播放队列时，播放队列入口改为显示选集",
				"新增播放模式：顺序 / 列表循环 / 单曲循环 / 随机 / 播完停止",
				"去掉部分页的倒序播放",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1017,
		date: "2026-09-10",
		updates: {
			improvement: [
				"支持在首页长按卡片直接进入UP空间",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1016,
		date: "2026-09-08",
		updates: {
			improvement: [
				"支持图片放大宽度与手机屏幕宽度一致",
			],
			bugfix: [
				"修复稍后再看等页面下拉刷新报错问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1015,
		date: "2026-09-07",
		updates: {
			improvement: [
				"支持清空失效的收藏视频",
				"支持清空已看完的、失效的稍后再看的视频",
				"支持查看和下载原图",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1014,
		date: "2026-09-06",
		updates: {
			improvement: [
				"支持听视频",
			],
			bugfix: [
				"修复mini播放器首帧自动显示控件的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1013,
		date: "2026-09-05",
		updates: {
			improvement: [
				"支持分享到微信显示为卡片样式",
				"首页可以选择不感兴趣某视频",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1012,
		date: "2026-09-04",
		updates: {
			improvement: [
				"番剧接入iPhone媒体控制器",
				"添加定时关闭能力",
				"优化首页卡片UI",
			],
			bugfix: [
				"修复mini播放器崩溃问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1011,
		date: "2026-09-02",
		updates: {
			improvement: [
				"添加多个可以拉黑的入口",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1010,
		date: "2026-09-01",
		updates: {
			bugfix: [
				"修复首页卡片长按交互UI错误问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1009,
		date: "2026-08-30",
		updates: {
			improvement: [
				"弹幕支持更大字号",
			],
			bugfix: [
				"修复弹幕默认关闭时，开启弹幕后卡顿问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1008,
		date: "2026-08-29",
		updates: {
			improvement: [
				"长按进度条滑动显示预览图",
				"mini播放器优化缓冲动画",
				"mini播放器优化控件响应",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1007,
		date: "2026-08-28",
		updates: {
			improvement: [
				"精简app大小",
			],
			bugfix: [
				"修复Mini播放器快进手势和返回手势同时响应的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1006,
		date: "2026-08-27",
		updates: {
			improvement: [
				"最常访问区域直播默认隐藏",
				"优化图标着色",
				"支持自定义底栏图标",
				"支持订阅主题包（https://minibili.zhaohe.org/themes/pets/pack.json）",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1004,
		date: "2026-08-26",
		updates: {
			improvement: [
				"首页和动态页顶部切换菜单使用原生样式",
				"去掉苹果音乐菜单样式",
				"mini播放器优化液态玻璃交互",
				"支持动图播放",
				"优化图片打开的动画",
				"优化评论区内容",
			],
			bugfix: [
				"修复媒体控制器偶尔不生效的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1003,
		date: "2026-08-25",
		updates: {
			improvement: [
				"支持直播全屏弹幕",
				"支持播放器中间上滑全屏",
				"公告通知优化",
				"优化弹幕性能",
				"优化图片加载",
			],
			bugfix: [
				"修复内嵌模式上下滑会导致控件变化的问题",
				"修复分P选择器滑动交互问题",
				"修复番剧视频内存占用较多的问题",
				"修复视频全屏后评论区重载问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1002,
		date: "2026-08-23",
		updates: {
			improvement: [
				"支持记录分P选择器位置，优化番剧选集选择器交互",
			],
			bugfix: [
				"修复首页滑动时滚动条异常的问题",
				"修复Mini播放器，隐藏控件时控件会跳动问题",
				"修复从UP投稿中查看视频后，返回丢失滑动位置的问题",
				"修复视频详情页，切换详情和评论tab，评论会重载问题",
				"修复BGM请求会影响详情页面高度问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1001,
		date: "2026-08-22",
		updates: {
			improvement: [
				"分区Tab支持双击回到顶部刷新",
				"繁体中文由【是但求其】帮助修正",
			],
			bugfix: [
				"修复搜索页搜索框交互不一致问题",
				"修复直播中媒体控制器的状态",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 1000,
		date: "2026-08-20",
		updates: {
			improvement: [
				"全屏模式下呼出评论区，按钮使用仅图标模式，防止文本太长UI错乱",
				"多分p视频做正确上报，番剧记录上次播放剧集",
			],
			bugfix: [
				"修复经典播放器下，某些视频无法显示左上角全屏按钮的问题",
				"修复了滑动位置意外变化的问题",
				"修复多图浏览，顶部有遮罩问题",
				"修复回复评论弹窗中，有一个异常小白条的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 180,
		date: "2026-08-18",
		updates: {
			bugfix: [
				"修复beta6崩溃问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 179,
		date: "2026-08-17",
		updates: {
			bugfix: [
				"修复mac视频播放崩溃问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 178,
		date: "2026-08-17",
		updates: {
			improvement: [
				"优化背景采样逻辑",
				"优化性能，首页及其他页面提升滑动帧率",
			],
			bugfix: [
				"修复底部tabview消失的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 177,
		date: "2026-08-16",
		updates: {
			improvement: [
				"添加转场动画",
				"优化弹幕引擎的发射和销毁逻辑",
				"多处文本使用系统预设字体而非固定写死",
			],
			bugfix: [
				"修复多刷新评论会导致app崩溃的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 176,
		date: "2026-08-15",
		updates: {
			improvement: [
				"支持新建、编辑、删除收藏夹",
				"支持收藏夹、收藏夹内容排序",
				"支持收藏夹内容批量迁移、删除、播放",
				"订阅合集批量播放",
				"历史记录批量播放",
				"统一播放通道，支持切换上/下一个视频以及正/倒序",
				"正确记录已看完/重播的视频状态",
				"支持点踩、举报评论",
				"支持删除自己的评论",
				"UP主可以在自己的作品下设置评论置顶和删除评论",
				"优化点赞、取消点赞、点踩、取消点赞的状态机制",
				"图片浏览顶部区域使用完全透明的策略",
				"支持设定全局的顶部、底部模糊状态（主要针对iOS27）",
			],
			bugfix: [
				"修复重复/多次刷新评论和回复时的错误",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 175,
		date: "2026-08-10",
		updates: {
			improvement: [
				"添加自动显示字幕开关",
			],
			bugfix: [
				"修复字幕错误显示问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 174,
		date: "2026-08-10",
		updates: {
			improvement: [
				"全屏评论区添加关闭按钮",
				"添加字幕支持",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 173,
		date: "2026-08-09",
		updates: {
			improvement: [
				"支持直播间发送弹幕",
				"优化直播间界面",
				"直播间支持点击头像跳转主播空间",
				"默认画质设置，区分Wi-Fi和流量",
			],
			bugfix: [
				"修复搜索结果标题存在异常文本的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 172,
		date: "2026-08-08",
		updates: {
			improvement: [
				"X指示器使用液态玻璃样式",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 171,
		date: "2026-08-08",
		updates: {
			improvement: [
				"修正粉色Logo预览图",
				"Mini播放器支持全屏状态下呼出评论区",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 170,
		date: "2026-08-04",
		updates: {
			improvement: [
				"图标色优化",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 169,
		date: "2026-08-04",
		updates: {
			improvement: [
				"添加图标预览图",
				"添加白、粉两种MiniBili图标",
				"默认蓝色图标修改黑色图标下的着色",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 167,
		date: "2026-08-03",
		updates: {
			improvement: [
				"支持更改App Logo，已预设塔菲、初音未来、阿尼亚和李天希",
				"移除双击暂停时，视频中间显示的播放状态",
			],
			bugfix: [
				"修复动态卡片中的稍后再看按钮太大挤占其他按钮位置的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 166,
		date: "2026-08-02",
		updates: {
			bugfix: [
				"修复Mini播放器自动切换分P后，丢失倍速设置的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 165,
		date: "2026-08-01",
		updates: {
			bugfix: [
				"直播相关问题修复",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 164,
		date: "2026-07-31",
		updates: {
			bugfix: [
				"修复有多个图片时，点开后面的图片下滑手势失效的问题",
				"修复放大图片后，单击关闭手势失效的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 162,
		date: "2026-07-30",
		updates: {
			improvement: [
				"经典播放器支持左右滑动快进快退",
				"优化图片浏览交互和体验",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 158,
		date: "2026-07-28",
		updates: {
			improvement: [
				"合集切换弹窗添加播放量和发布时间",
				"合集选择任意P播放时，受视频自动播放开关设置控制",
				"添加转后台时继续播放设置",
			],
			bugfix: [
				"修复设置自定义底栏菜单后，底栏不会自动隐藏的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 157,
		date: "2026-07-26",
		updates: {
			improvement: [
				"mini播放器添加控件高光和阴影，确保白色背景视频能看清控件内容",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 156,
		date: "2026-07-23",
		updates: {
			bugfix: [
				"修复了评论区点赞动画异常问题",
				"修复了评论区回复弹窗交互问题",
				"修复了长按复制评论区内容交互异常问题",
				"修复了动态页交换横屏竖屏时图片会错乱问题",
				"修复了图片本身规格太高会影响周围点击事件异常问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 155,
		date: "2026-07-21",
		updates: {
			bugfix: [
				"修复评论区在无玻璃样式下的分割线UI问题",
				"修复评论区点赞按钮可能会出现UI错误的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 154,
		date: "2026-07-21",
		updates: {
			improvement: [
				"评论区使用UIKit重写，大幅提升性能",
				"Mini播放器左右滑动时，进度条等控件不再显示",
				"Mini播放器左右滑动时的指示器样式优化",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 153,
		date: "2026-07-20",
		updates: {
			improvement: [
				"优化点开分P选择器时的交互",
				"优化Mini播放器暂停按钮样式",
				"优化Mini播放器左右滑动快进快退时的样式",
				"优化搜索页的交互操作和状态",
			],
			bugfix: [
				"修复在收藏夹中点开视频，每次返回强制跳转到默认收藏夹的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 152,
		date: "2026-07-18",
		updates: {
			improvement: [
				"首次点击选P弹窗，自动定位播放P",
				"添加自定义弹幕描边",
				"添加自定义弹幕显示区域",
				"优化弹幕显示",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 151,
		date: "2026-07-17",
		updates: {
			improvement: [
				"画中画响应设置开关",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 150,
		date: "2026-07-16",
		updates: {
			improvement: [
				"更新搜索页交互及UI",
				"长按倍速增加触觉反馈（震动）",
				"倍速指示器开关接入Mini播放器",
				"增加手动画中画",
				"新增配置【进度条置底】",
			],
			bugfix: [
				"修复长按倍速时，弹幕跳动的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 139,
		date: "2026-07-13",
		updates: {
			improvement: [
				"经典模式支持切换Mini播放器或原版播放器",
				"Mini播放器使用原生音量调节指示器",
				"视频解码优先AV1",
				"添加繁体中文",
			],
			bugfix: [
				"修复分区出现错误的问题",
				"修复多个页面按钮液态玻璃重叠问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 137,
		date: "2026-07-11",
		updates: {
			improvement: [
				"首页、动态页添加左右滑动切换手势",
				"视频解码优先AV1",
				"杜比视界视频解码重写",
				"可以隐藏底部菜单标题",
				"App内绝大部分UI和文本完成自定义主题色适配",
			],
			bugfix: [
				"修复短信登录后无法投币的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 136,
		date: "2026-07-09",
		updates: {
			improvement: [
				"花瓣选择器使用合适的大小",
				"可以关闭动态页顶部的关注列表按钮",
				"可以设定等级、大会员是官方模式或经典样式",
			],
			bugfix: [
				"修复视频没评论的时候不能发评论的问题",
				"修复主题色选择器的交互错误"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 134,
		date: "2026-07-08",
		updates: {
			improvement: [
				"添加推荐视频（网页版）",
				"支持iOS多级导航返回",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 133,
		date: "2026-07-07",
		updates: {
			improvement: [
				"经典模式视频区域现在使用自适应模式",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 132,
		date: "2026-07-02",
		updates: {
			improvement: [
				"支持自定义底部控件按钮",
				"横屏模式下电量、时间显示优化",
				"手势操作只会同时响应一种",
				"音量调节指示器现在只会显示一种",
				"支持拉伸视频播放",
				"发送弹幕窗口可以直接按下键盘回车键发送，优化样式",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 131,
		date: "2026-07-01",
		updates: {
			improvement: [
				"观影模式控件布局更新",
				"播放界面显示时间、电量、网速",
				"支持设定屏幕双击暂停或快进快退",
				"支持设定播放器控件的液态玻璃样式",
				"正确显示2X指示器的位置",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 130,
		date: "2026-06-30",
		updates: {
			improvement: [
				"观影模式UI和交互全面升级"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 129,
		date: "2026-06-25",
		updates: {
			improvement: [
				"可以在设置中关闭自动播放下一P"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 128,
		date: "2026-06-22",
		updates: {
			improvement: [
				"识别视频BGM信息",
				"添加BGM详情和关联视频"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 127,
		date: "2026-06-17",
		updates: {
			improvement: [
				"全屏状态下中间下滑退出全屏"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 126,
		date: "2026-06-15",
		updates: {
			improvement: [
				"自动切换下一P时，自动播放",
				"可以在设置中关闭自适应全屏，这样手动点击全屏后会根据重力调整方向",
				"优化设置页布局"
			],
			bugfix: [
				"修复自动切换下一P弹幕没更新的问题",
				"修复某些视频是竖屏点击全屏变横屏的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 125,
		date: "2026-06-13",
		updates: {
			improvement: [
				"充电视频做正确提示",
				"设置页添加手势相关的使用手册",
				"视频详情页支持三指上下滑收起和展开视频区域"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 124,
		date: "2026-06-11",
		updates: {
			improvement: [
				"跟随重力切换全屏(beta)",
				"搜索记录不能超出屏幕"
			],
			bugfix: [
				"修复搜索联想词点击事件和搜索事件冲突问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 123,
		date: "2026-06-10",
		updates: {
			improvement: [
				"双列紧凑卡片可以设置所有额外信息都隐藏",
				"记录搜索历史，修正文案和逻辑",
				"初始化App固定加载顺序",
				"双击搜索按钮动作优化"
			],
			bugfix: [
				"修复视频会自动被暂停的问题(beta)"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 122,
		date: "2026-06-09",
		updates: {
			improvement: [
				"iOS27去掉底部搜索栏，改用顶部搜索",
				"iOS27修复兼容分割搜索按钮",
				"在搜索界面再次点击底部搜索按钮唤醒键盘",
				"可以在隐私中关闭搜索记录"
			],
			bugfix: [
				"修复搜索界面无内容时UI错误问题",
				"修复搜索时搜索词和状态异常问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 121,
		date: "2026-06-09",
		updates: {
			improvement: [
				"修复视频会自动被停止的问题(beta)",
				"可以在设置中关闭热搜",
				"支持设置单击或双击刷新首页和动态",
				"使用iOS27的NowPlaying框架做媒体管理"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 119,
		date: "2026-06-08",
		updates: {
			improvement: [
				"直播间清晰度取流优化",
				"直播间添加更新元信息显示",
				"直播间优先HEVC编码视频源",
				"直播间优化iPad下的样式"
			],
			bugfix: [
				"修复无玻璃样式下，动态页的最常访问区域异常UI的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 118,
		date: "2026-06-07",
		updates: {
			improvement: [
				"动态页的最常访问区域纵向时使用圆角矩形",
				"动态页中的直播卡片跳转到MiniBili直播间",
				"动态页卡片字体自适应大小",
				"直播间取流算法优化",
				"添加搜索联想词和热搜",
			],
			bugfix: [
				"修复最常访问，如果一个UP同时有直播和有动态异常显示的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 117,
		date: "2026-06-06",
		updates: {
			improvement: [
				"加速格式转换，首帧播放更快"
			],
			bugfix: [
				"修复空降助手生效后自动暂停的问题",
				"修复视频拖动进度条偶发状态不同步的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 116,
		date: "2026-06-05",
		updates: {
			improvement: [
				"动态页添加关注列表按钮"
			],
			bugfix: [
				"修复打开私信页报错的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 115,
		date: "2026-06-04",
		updates: {
			improvement: [
				"'最常访问'区域支持顶部或左侧显示",
				"优化评论区多页性能"
			],
			bugfix: [
				"修复'最常访问'区域消失的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 113,
		date: "2026-06-03",
		updates: {
			improvement: [
				"修复部分视频显示证书异常无法播放的问题"
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 112,
		date: "2026-06-03",
		updates: {
			improvement: [
				"可以设置固定动态页的顶部UP栏"
			],
			bugfix: [
				"修复手势调节音量会从0开始的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 111,
		date: "2026-06-02",
		updates: {
			improvement: [
				"动态菜单顶部UP区域交互修改",
				"UP个人空间添加合集",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 110,
		date: "2026-05-31",
		title: "由于某些原因，此版本之后不会再支持缓存视频导出到图库",
		updates: {
			improvement: [
				"支持缓存4k/HDR/8K视频",
				"更准确的缓存管理",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 109,
		date: "2026-05-28",
		updates: {
			bugfix: [
				"修复了设定关闭底部菜单，重启后会有页面占位的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 108,
		date: "2026-05-27",
		updates: {
			improvement: [
				"支持关闭底部Tab菜单",
				"优化多个页面视频卡片样式，优化多个页面的性能",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 107,
		date: "2026-05-26",
		updates: {
			improvement: [
				"支持自定义底栏菜单",
				"直播根据视频源规格判断放大后的横屏或竖屏显示",
				"弹幕快进快退优化",
				"竖屏视频弹幕不会再突破灵动岛区域",
				"升级图片加载库到最新版本，优化性能和修复一些问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 97,
		date: "2026-05-21",
		updates: {
			improvement: [
				"评论区优化列表显示性能",
				"评论区显示用户会员标识和等级",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 96,
		date: "2026-05-18",
		updates: {
			improvement: [
				"视频页按照屏幕大小兼容显示（iPad也有）",
				"视频页支持收起视频区域，专注查看评论",
				"视频页背景图优化",
				"持续优化App端推荐",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 95,
		date: "2026-05-16",
		updates: {
			improvement: [
				"支持左右滑动查看图片",
				"支持单击图片退出预览",
				"添加崩溃日志收集",
				"音量调节使用系统的UI",
				"视频播放完毕更新历史记录",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 94,
		date: "2026-05-15",
		updates: {
			improvement: [
				"修复非86手机号获取验证码失败的问题",
				"设置页分二级菜单来管理",
				"优化App缓存的信息展示",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 93,
		date: "2026-05-14",
		updates: {
			feature: [
				"支持短信登录",
			],
			improvement: [
				"可以在设置中关闭私信红点",
				"添加一件清理未读消息功能",
				"真正的App推荐流（需要退出并用短信重新登录）",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 92,
		date: "2026-05-13",
		updates: {
			improvement: [
				"优化私信相关交互和页面",
			],
			bugfix: [
				"修复空降助手不生效的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 91,
		date: "2026-05-12",
		updates: {
			feature: [
				"添加私信功能",
			],
			improvement: [
				"优化“我的”菜单的UI和交互",
				"优化多个界面的性能",
			],
			bugfix: [
				"修复保存图片崩溃的问题",
				"修复导出缓存视频崩溃的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 90,
		date: "2026-05-10",
		updates: {
			improvement: [
				"普通视频兼容观影模式",
				"充电视频做正确提示",
			],
			bugfix: [
				"修复竖屏视频点击全屏变成横屏的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 89,
		date: "2026-05-08",
		updates: {
			improvement: [
				"App切到后台，视频继续播放",
			],
			bugfix: [
				"修复从详情页回到列表页，视频依旧会播放1-2秒的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 88,
		date: "2026-05-08",
		updates: {
			improvement: [
				"支持灵动岛显示视频信息和控制播放",
				"添加默认夜间模式壁纸",
			],
			bugfix: [
				"修复媒体播放器不显示标题和作者信息的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 87,
		date: "2026-05-07",
		updates: {
			improvement: [
				"UP主个人空间的动态添加发布时间显示",
				"全局背景图片支持单独设置显示或隐藏",
			],
			bugfix: [
				"修复评论区无法点击链接跳转的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 86,
		date: "2026-05-06",
		updates: {
			bugfix: [
				"修复部分UP主动态的图片不显示问题",
				"修复点击首页或我的菜单时可能崩溃的问题",
				"修复部分资源占用过高问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 85,
		date: "2026-05-03",
		updates: {
			feature: [
				"添加观影模式，使用全新的播放器实现（现阶段仅番剧使用）"
			],
			improvement: [
				"UP主个人空间UI优化",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 84,
		date: "2026-05-03",
		updates: {
			improvement: [
				"优化列表页发热问题",
			],
			bugfix: [
				"去掉首页和动态滑动手势，防止误触"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 83,
		date: "2026-05-01",
		updates: {
			improvement: [
				"优化列表页发热问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 82,
		date: "2026-05-01",
		title: "同步先行版build82及更早内容",
		updates: {
			feature: [
				"全面升级的液态玻璃！",
				"支持视频缓存",
				"支持将缓存的视频导出到图库",
				"首页添加影视专区",
				"直播页接入评论",
				"“我的”菜单添加头像（参考GitHub）",
				"首页和动态页支持左右滑动切换（容易误触）",
				"支持明亮模式和黑暗模式设置各自的壁纸",
				"评论区支持下拉刷新",
				"支持转发动态",
				"【双列模式下】iPhone和iPad横屏时，视频列表自适应列表布局",
				"UP主个人空间改版",
				"iOS版本内置了 Apple Watch 应用",
				"iOS版本兼容 macOS 桌面端",
			],
			improvement: [
				"视频页的操作菜单，将复制相关的能力收拢为二级菜单",
				"去掉动态页中的推广卡片",
				"动态页的交互改版",
				"评论区整体结构优化，使用卡片模式",
				"优化弹幕播放的性能",
				"固化评论区表情，防止界面切换时闪烁",
				"首页、搜索、历史记录等页面，添加视频页返回列表页时的动画",
				"动态页详情和列表职责分离，优化性能",
				"设置页优化布局和交互",
				"固定评论区行高，防止图片和文字混合显示时的行高异常问题",
			],
			bugfix: [
				"修复了部分国创的动漫不能播放的问题",
				"修复视频退出全屏后，顶部工具栏位移的问题",
				"修复视频页操作过快可能导致的播放器状态异常问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 82,
		date: "2026-04-23",
		updates: {
			improvement: [
				"iOS版本兼容 macOS 桌面端。",
				"iOS版本内置了 Apple Watch 应用。",
			],
		},
		platforms: [AppPlatform.iOS, AppPlatform.macOS, AppPlatform.watchOS],
	},
	{
		version: "先行版",
		build: 81,
		date: "2026-04-21",
		updates: {
			feature: [
				{
					text: "UP主个人空间更新",
					images: ["/log/81-UP.webp"]
				}
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 80,
		date: "2026-04-18",
		updates: {
			improvement: [
				"设置页优化布局和交互",
				"固定评论区行高，防止图片和文字混合显示时的行高异常问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 4,
		date: "2026-04-15",
		updates: {
			improvement: [
				"对接新版 MiniBili 内核",
				"视频详情页使用更合理的布局，展示更多信息",
				"首页、关注页布局优化",
			],
		},
		platforms: [AppPlatform.macOS],
	},
	{
		version: "先行版",
		build: 79,
		date: "2026-04-15",
		updates: {
			improvement: [
				"动态详情始终加载评论区",
				"首页、分区、收藏列表补充滑动动画",
				"番剧、直播兼容多列模式",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 78,
		date: "2026-04-13",
		updates: {
			feature: [
				{
					text: "【双列模式下】iPhone和iPad横屏时，视频列表自适应列表布局。",
					images: ["/log/78-首页.webp"]
				}
			],
			improvement: [
				"弹幕播放优化性能",
			],
			bugfix: [
				"修复视频页操作过快可能导致的播放器状态异常问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 77,
		date: "2026-04-12",
		updates: {
			feature: [
				"支持转发动态",
			],
			improvement: [
				"动态页详情和列表职责分离，优化性能",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 76,
		date: "2026-04-10",
		updates: {
			improvement: [
				"首页、搜索、历史记录等页面，添加视频页返回列表页时的动画",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 75,
		date: "2026-04-10",
		updates: {
			bugfix: [
				"修复视频退出全屏后，顶部工具栏位移的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 74,
		date: "2026-04-09",
		updates: {
			improvement: [
				"固化评论区表情，防止界面切换时闪烁",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 73,
		date: "2026-04-08",
		updates: {
			improvement: [
				"支持明亮模式和黑暗模式设置各自的壁纸",
				"评论区支持下拉刷新",
				"优化弹幕播放的性能",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 72,
		date: "2026-04-07",
		updates: {
			improvement: [
				"添加无玻璃样式",
			],
			bugfix: [
				"修复动态顶部的UP主区域会意外响应手势的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 71,
		date: "2026-04-06",
		title: "这将是真正的、全面的液态玻璃版本了！",
		updates: {
			feature: [
				{
					text: "全面升级的液态玻璃！",
					images: ["/log/71-热门.webp", "/log/71-动态.webp"]
				},
				"评论区整体结构优化，使用卡片模式",
				"“我的”菜单添加头像（参考GitHub）",
			],
			improvement: [
				"动态页去掉预览区的评论",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 70,
		date: "2026-04-04",
		updates: {
			feature: [
				"直播页接入评论",
				"首页和动态页支持左右滑动切换（容易误触）",
			],
			improvement: [
				"动态页的交互改版",
				"去掉动态页中的推广卡片",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 69,
		date: "2026-04-03",
		updates: {
			improvement: [
				"首页添加影视专区",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 67,
		date: "2026-04-02",
		updates: {
			improvement: [
				"支持视频缓存",
				"支持将缓存的视频导出到图库",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 6,
		date: "2026-04-01",
		updates: {
			improvement: [
				"使用iOS版的内核",
			],
		},
		platforms: [AppPlatform.watchOS],
	},
	{
		version: "先行版",
		build: 66,
		date: "2026-04-01",
		updates: {
			improvement: [
				"视频页的操作菜单，将复制相关的能力收拢为二级菜单",
			],
			bugfix: [
				"修复了部分国创的动漫不能播放的问题"
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 65,
		date: "2026-04-01",
		title: "同步先行版build65及更早内容",
		updates: {
			feature: [
				"番剧添加弹幕",
				"支持音质切换",
				"切换CDN（beta）",
				"评论区支持显示表情",
				"添加【我的订阅】",
				"支持稍后再看自动连播",
				"支持App内显示专栏内容",
				"评论区支持5:20这种时间格式的跳转",
				"评论区显示是否是VIP、置顶、UP主点赞等更多信息",
				"UP的评论会标明UP主",
				"可以保存视频封面到相册",
				"动态页面添加追番菜单",
				"添加弹幕设置（字号、透明度）",
			],
			improvement: [
				"优化普通视频和番剧的播放器",
				"发评论和弹幕的窗口使用液态玻璃",
				"优化设置页的UI和交互",
				"优化直播列表的卡片样式",
				"音量和视频手势调节指示器使用液态玻璃样式",
				"加快视频的格式转换",
				"优化稍后再看、我的收藏页面的性能问题",
				"添加一个新的双列卡片样式（双列精简）",
				"评论区整体UI和组件重构",
				"设置页做了统一的分类优化",
				"动态页面UI大幅优化",
				"优化底部菜单单击和双击互动",
				"番剧页面布局优化",
				"优化绝大部分页面字体样式",
			],
			bugfix: [
				"修复评论区加载多页后的掉帧问题",
				"修复动态页面嵌套的评论区加载更多产生的掉帧问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 65,
		date: "2026-03-20",
		updates: {
			feature: [
				"番剧添加弹幕",
			],
			improvement: [
				"优化普通视频和番剧的播放器",
				"修复全屏幕状态下手势失效的问题",
				"发评论和弹幕的窗口使用液态玻璃",
				"处理了评论区中的图片排列异常问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 64,
		date: "2026-03-16",
		updates: {
			feature: [
				"支持音质切换",
				"支持稍后再看自动连播（只支持普通视频，暂时不包含番剧）",
			],
			improvement: [
				"优化设置页的UI和交互",
				"优化直播列表的卡片样式",
				"音量和视频手势调节指示器使用液态玻璃样式",
				"加快视频的格式转换",
			],
			bugfix: [
				"修复了部分视频无法加载的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 63,
		date: "2026-03-13",
		updates: {
			feature: [
				"分P视频自动播放下一P",
			],
			improvement: [
				"修复评论区加载多页后的掉帧问题",
				"修复动态页面嵌套的评论区加载更多产生的掉帧问题",
				"优化稍后再看、我的收藏页面的性能问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 62,
		date: "2026-03-12",
		updates: {
			feature: [
				"切换CDN（beta）",
			],
			improvement: [
				"添加一个新的双列卡片样式",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 61,
		date: "2026-03-10",
		updates: {
			feature: [
				"评论区支持显示表情",
				"评论区支持显示是否是VIP、置顶、UP主点赞等信息",
				"评论区支持5:20这种时间格式的跳转",
				"可以保存视频封面到相册",
			],
			improvement: [
				"评论区整体UI和组件重构",
				"评论区评论优化了弹出层的回复和交互布局",
				"设置页做了统一的分类优化",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 60,
		date: "2026-03-09",
		updates: {
			improvement: [
				"动态页面UI大幅优化",
				"动态页面添加追番菜单",
				{
					text: "视频列表卡片UI优化",
					images: ["/log/60-首页.webp"]
				}
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 59,
		date: "2026-03-07",
		updates: {
			feature: [
				"添加弹幕设置（字号、透明度）",
				"UP的评论会标明UP主",
				"App内显示专栏内容",
			],
			improvement: [
				"评论区UI优化",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 58,
		date: "2026-03-05",
		updates: {
			improvement: [
				"搜索界面UI和交互优化",
				{
					text: "首页的单列展示模式UI优化",
					images: ["/log/58-搜索.webp"]
				}
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 57,
		date: "2026-03-03",
		updates: {
			feature: [
				"添加【我的订阅】",
			],
			improvement: [
				"优化底部菜单单击和双击互动",
				"番剧页面布局优化",
				"优化绝大部分页面字体样式",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 56,
		date: "2026-02-23",
		title: "2026-03-01同步为公测版",
		updates: {
			feature: [
				"支持番剧和电影的播放",
				"支持用户空间搜索视频、视频排序",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 55,
		date: "2026-02-15",
		updates: {
			improvement: [
				"添加标题屏蔽词",
				"查询界面UI优化",
				"动态界面UI优化",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 54,
		date: "2026-02-13",
		updates: {
			feature: [
				"视频详情页菜单添加一些快捷功能",
				"动态页的文本详情如果有链接支持点击跳转",
			],
			bugfix: [
				"修复动态页面的图片形状、边距、高度问题",
				"修复动态页查看文本详情被折行的问题",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 53,
		date: "2026-02-11",
		updates: {
			improvement: [
				"动态页面优化交互和卡片",
				"添加 MiniBili 的 URL scheme"
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 51,
		date: "2026-02-07",
		title: "所有参考项目和直接引用的代码库，都在：【我的-关于-致谢】中列出了。",
		updates: {
			improvement: [
				"加快一点视频解析速度",
				"动态页视频可以直接添加到稍后再看",
				"搜索页如果没有关键词则恢复到最初界面",
				{
					text: "添加一个颜色选择器，可以自定义多处颜色（例如首页的推荐、热门等等）",
					images: ["/log/51-颜色选择.mp4"]
				}
			],
			bugfix: [
				"一些其他优化",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 50,
		date: "2026-02-05",
		updates: {
			improvement: [
				"收藏夹弹窗支持拉高显示更多内容",
				{
					text: "评论回复的交互界面改版",
					images: ["/log/50-回复.mp4"]
				}
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 49,
		date: "2026-02-02",
		updates: {
			improvement: [
				"画中画的小窗口，从桌面（其他软件）返回到 MiniBili 恢复播放器 UI",
			],
			feature: [
				"视频播放器，左边区域上下滑动调节亮度，右边区域调节音量，中间区域下滑退出全屏",
				{
					text: "发弹幕和发评论的交互窗口更新",
					images: ["/log/49-弹幕.webp", "/log/49-评论.webp"]
				}
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 48,
		date: "2026-02-01",
		updates: {
			improvement: [
				"视频清晰度切换弹窗优化",
			],
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 47,
		date: "2026-01-27",
		updates: {
			improvement: [
				"视频卡片和直播卡片改版，增加液态玻璃效果",
			],
			feature: [
				"支持删除历史记录",
			],
			bugfix: [
				"修复多个弹出窗口按钮样式不一样的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 46,
		date: "2026-01-24",
		updates: {
			improvement: [
				"添加爱发电赞助墙～感谢所有赞助我的小伙伴！",
			],
			bugfix: [
				"修复各个界面视频封面被拉伸问题",
				"修复搜索解析错误问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 45,
		date: "2026-01-23",
		updates: {
			bugfix: [
				"撤回评论区表情（有无法显示全部评论的问题）",
				"修复我的收藏、稍后再看等页面背景色问题",
				"修复切换到App推流，UP主头像设置没有联动修改的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "先行版",
		build: 44,
		date: "2026-01-20",
		updates: {
			feature: [
				"支持App推荐流（不显示头像和发布时间）",
				"支持评论区表情显示",
				"新增双击底部 TabBar 图标刷新当前页面的功能",
				"「稍后再看」与「我的收藏」添加额外的长按交互菜单",
				"更新图片加载框架为 Nuke，极大提升了列表滑动流畅度与图片加载速度",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 3,
		date: "2026-01-16",
		updates: {
			feature: [
				"多平台登录信息同步",
				"历史、收藏、稍后再看管理",
				"播放视频",
			]
		},
		platforms: [AppPlatform.macOS],
	},
	{
		version: "公测版",
		build: 43,
		date: "2026-01-14",
		updates: {
			improvement: [
				"Logo恢复",
			],
			bugfix: [
				"修复合集和分P切换时间可能错误的问题",
				"修复切换子分P，拖动进度卡死的问题",
				"修复切换子分P，播放内容错误问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 42,
		date: "2026-01-11",
		updates: {
			improvement: [
				"优化Logo边缘锯齿和夜间模式下的显示效果",
			],
			bugfix: [
				"修复视频详情页底部菜单有意外背景色的问题",
				"修复视频进入全屏幕时动画翻转的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 41,
		date: "2026-01-10",
		updates: {
			improvement: [
				"视频全屏显示更多元信息",
				"全屏幕状态下，时间和电量（5%误差）的显示放在作者这一行",
			],
			feature: [
				"添加黑名单管理",
				"首页视频卡片长按支持拉黑UP",
				"可以设置下滑时最小化底部菜单",
				"可以设置视频播放结束后自动重播",
			],
			bugfix: [
				"播放器优化许多底层逻辑",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 40,
		date: "2026-01-06",
		updates: {
			feature: [
				"支持空降助手",
				"适配系统锁屏与控制中心，支持显示视频标题及封面",
				"UP主空间的视频卡片增加观看进度显示",
			],
			bugfix: [
				"解决部分场景下的闪退问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 5,
		date: "2026-01-02",
		updates: {
			bugfix: [
				"修复多个界面数据解析失败的问题",
			]
		},
		platforms: [AppPlatform.watchOS],
	},
	{
		version: "公测版",
		build: 39,
		date: "2025-12-30",
		updates: {
			feature: [
				"支持纯透明图标",
			],
			bugfix: [
				"处理稍后再看可能无法解析的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 38,
		date: "2025-12-29",
		updates: {
			improvement: [
				"优化弹幕弹窗",
			],
			feature: [
				"支持在“我的”-“动态”直接点进自己的空间",
			],
			bugfix: [
				"处理播放器被空白区域挤掉的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 37,
		date: "2025-12-29",
		title: "首页苹果音乐样式此版本不要再使用了，等之后的版本优化",
		updates: {
			improvement: [
				"恢复发送弹幕功能",
				"恢复视频页添加到稍后再看功能",
				"恢复自动选择最高清晰度",
			],
			feature: [
				"支持记忆播放",
				"添加首页长按视频卡片加入稍后再看功能",
			],
			bugfix: [
				"修复合集、分P、视频卡片显示的时长错误问题",
				"修复长按视频2倍速弹幕会消失的问题",
				"修复视频页进入UP主个人空间，手势返回直接回到列表页问题",
				"修复搜索界面点击某个视频再返回整体UI错误问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 36,
		date: "2025-12-28",
		updates: {
			bugfix: [
				"修复了部分账号无法登陆的问题",
				"修复首页设置面板自动关闭的问题",
				"修复夜间模式下，个人卡片UI问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 34,
		date: "2025-12-28",
		title: "此版本最低支持iOS26.0，整体项目大幅重写，为其他端的兼容开发做准备。",
		updates: {
			improvement: [
				"优化带图评论的布局",
				"优化评论和回复的查看、点赞、回复交互",
				"优化投币、收藏、切换清晰度等交互窗口",
				"优化直播，添加自动切换线路和重试",
				"优化播放器切换和重试的状态提醒",
				"优化合集和分P的定位及播放",
				"优化整体App内存占用",
			],
			feature: [
				"历史记录、我的收藏、稍后再看支持高级筛选和查询",
				"搜索页面的UI和查询能力大幅升级",
				"动态适配最常访问UP区域",
				"弹幕增加描边，白色背景也能看清",
				"如果你有多设备，此版本登陆后，各个端将共享此登陆状态，退出同理",
			],
			bugfix: [
				"修复了一些视频在某些清晰度无法播放的问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 4,
		date: "2025-12-17",
		updates: {
			improvement: [
				"明确错误提示和权限问题。",
			],
		},
		platforms: [AppPlatform.watchOS],
	},
	{
		version: "公测版",
		build: 3,
		date: "2025-12-17",
		title: "Apple Watch第一个版本发布啦！",
		updates: {
			feature: [
				"支持搜索视频",
				"支持查看推荐列表、视频播放",
				"支持查看我的收藏、历史记录、稍后再看",
				"此版本支持将登陆状态同步到其他端，例如Apple Watch登陆了，iPhone（Mac）也会自动同步登陆状态。",
			],
		},
		platforms: [AppPlatform.watchOS],
	},
	{
		version: "公测版",
		build: 33,
		date: "2025-12-10",
		updates: {
			improvement: [
				"大幅优化首页掉帧问题",
			],
			feature: [
				"全屏幕播放时，点击屏幕，右上角显示时间和电量（5%的误差）",
			],
		},
	},
	{
		version: "公测版",
		build: 32,
		date: "2025-12-05",
		updates: {
			bugfix: [
				"修复了build31默认字体大小下的UI错乱问题",
			]
		},
		platforms: [AppPlatform.iOS],
	},
	{
		version: "公测版",
		build: 31,
		date: "2025-12-05",
		updates: {
			improvement: [
				"优化视频详情页的性能",
				"优化动态页布局并且加了一点液态玻璃元素",
				"依旧使用网页版推荐，但是修复了重复推荐的问题",
				"可以在设置中关闭分区顶部的横向滚动栏，使用下拉菜单",
			],
			feature: [
				"支持发送弹幕",
				"支持弹幕和视频一起暂停、倍速播放",
				"支持分P、合集定位到播放的视频",
				"支持从历史记录进入播放页面，定位到上次播放的地方",
				"支持评论和动态的图片下载、分享、下拉关闭",
				"动态页可直接取关，可直接进入UP个人空间",
				"简介中如果有链接，可以直接点击跳转到浏览器",
				"评论区支持切换最新和最热",
				"支持评论和简介长按复制",
			],
			bugfix: [
				"修复了评论区有图片和文字的，一打开就是图片看不了回复的问题",
				"修复了视频简介的异常UI",
				"修复了iOS26.1苹果音乐样式在其他Tab出现空白的问题",
				"修复了个人空间无法查看动态的问题",
				"还有一其他的小问题修复",
			]
		},
	},
	{
		version: "公测版",
		build: 30,
		date: "2025-12-01",
		title: "此版本仍然支持iOS18，但未做任何测试。之后版本的问题反馈只会处理iOS26+，低版本不考虑体验问题。",
		updates: {
			improvement: [
				"又推进了一点弹幕的工作（能用但还不完善，不用提反馈）",
				"视频详情页改了一点点液态玻璃的UI",
			],
			feature: [
				"支持隐藏底部的首页、关注和分区菜单",
				"支持清理整个App的缓存不仅是内存相关缓存",
				"添加点赞投币等触觉反馈",
			],
			bugfix: [
				"修复了首页紧凑型菜单没有直播项的问题",
				"修复了无法投币的问题",
				"修复了首页配置了默认Tab但是不生效的问题",
			]
		},
	},
	{
		version: "公测版",
		build: 29,
		date: "2025-11-24",
		updates: {
			improvement: [
				"优化列表页UP主这一行的icon和文本",
				"处理部分操作的风控问题（可能）",
			],
			feature: [
				"支持直播",
				"支持番剧",
				"支持电影（关注哔哩哔哩电影）",
				"支持分区",
			],
			bugfix: [
				"一些小问题的修复和优化"
			]
		},
	},
	{
		version: "公测版",
		build: 27,
		date: "2025-11-21",
		updates: {
			improvement: [
				"支持设置首页和动态页的默认tab",
				"视频详情页的清晰度现在会用图标表示而不是字符串",
				"现在清晰度可以手动调节到比默认值更低的画质",
			]
		},
	},
	{
		version: "公测版",
		build: 26,
		date: "2025-11-12",
		updates: {
			improvement: [
				"视频详情页一些优化和改进",
				"视频详情和评论双列显示，参考官B设计",
				"现在许多界面都不会再显示底部的菜单栏",
				"现在已经正确的解析分P和合集",
			],
			feature: [
				"首页视频封面的小浮窗支持隐藏",
				"可以设置是否自动画中画",
				"评论区支持看图",
				"文字动态和图片动态支持查看详情和评论",
			],
			bugfix: [
				"一些小问题的修复和优化"
			]
		},
	},
	{
		version: "公测版",
		build: 25,
		date: "2025-11-08",
		updates: {
			improvement: [
				"优化视频详情页顶部菜单",
				"可选不显示UP主头像，加快一点速度",
				"可以自定义苹果音乐样式占位符",
			],
			feature: [
				"添加稍后再看功能",
			],
			bugfix: [
				"修复苹果音乐样式菜单栏点击奔溃的问题"
			]
		},
	},
	{
		version: "公测版",
		build: 24,
		date: "2025-11-07",
		updates: {
			improvement: [
				"可以设置长按“2X”标识是否显示",
				"优化“2X”标识的位置",
				"优化关注和粉丝页，不再用弹出窗口交互",
			],
			feature: [
				"支持选择默认画质",
				"支持自动选择最高画质",
				"添加一个新的列表布局，参考官方的搜索页",
				"支持删除稍后再看",
			],
			bugfix: [
				"修复了进入视频页时顶部闪烁的问题"
			]
		},
	},
	{
		version: "公测版",
		build: 23,
		date: "2025-11-05",
		updates: {
			improvement: [
				"优化评论展示和交互",
				"优化首页列表加载机制",
				"现在查看评论不会暂停视频播放",
			],
			feature: [
				"支持分享视频",
				"添加新的紧凑型顶部菜单（iOS26）",
			],
			bugfix: [
				"修复了视频页进入和退出一些资源未释放的问题",
				"修复了视频播放页进入UP主空间视频会一直后台播放的问题",
				"修复了点击全屏时，视频先翻转180度再横屏",
				"修复了回复评论的弹窗偶尔白屏的问题",
			]
		},
	},
	{
		version: "公测版",
		build: 22,
		date: "2025-11-04",
		updates: {
			bugfix: [
				"处理点哪儿哪儿就报错的问题",
			]
		},
	},
	{
		version: "公测版",
		build: 21,
		date: "2025-11-04",
		updates: {
			improvement: [
				"视频进入全屏不会暂停播放",
			],
			bugfix: [
				"优化了进入视频详情页的一些逻辑",
				"优化了历史记录同步的一些问题",
			]
		},
	},
	{
		version: "公测版",
		build: 20,
		date: "2025-11-04",
		updates: {
			bugfix: [
				"修复了iOS26.1底部菜单异常显示问题",
			]
		},
	},
	{
		version: "公测版",
		build: 19,
		date: "2025-11-03",
		title: "此版本最低支持iOS17.2，并且在未来会逐步提升支持的系统版本",
		updates: {
			improvement: [
				"升级了之前的缓存系统",
				"更新首页设置页样式",
			],
			feature: [
				"支持大会员切换画质",
				"添加Apple Music样式的底部菜单（iOS26）",
			],
			bugfix: [
				"修复顶部Tab菜单黑暗模式下看不清字的问题",
				"修复了部分机型进入视频详情页会奔溃的问题",
			]
		},
	},
	{
		version: "公测版",
		build: 18,
		date: "2025-10-28",
		updates: {
			bugfix: [
				"处理iOS17、iOS18视频页顶部菜单栏显示的问题。",
			]
		},
	},
	{
		version: "公测版",
		build: 17,
		date: "2025-10-28",
		updates: {
			improvement: [
				"优化首页和动态页顶部交互（iOS26最佳）",
				"iOS17添加一个回到顶部的按钮",
				"iOS18和iOS26可以再次点击底部菜单直接回到顶部",
				"首页、动态页切换Tab将自动回到顶部",
				"视频详情页固定视频播放部分，可以在看视频的时候刷评论",
				"下载管理界面优化",
				"搜索界面去掉自定义的搜索栏，使用弹出式窗口交互",
				"优化动态界面的点赞和评论折行问题",
			],
			feature: [
				"「预告」添加清晰度切换的占位",
				"“根据投票结果，画质切换为大家最关心的功能，下个版本将全力开发此能力”",
			],
			bugfix: [
				"历史记录能够同步播放进度",
				"其他的一些小问题修复",
			]
		},
	},
	{
		version: "公测版",
		build: 15,
		date: "2025-10-24",
		updates: {
			improvement: [
				"iOS26适配，使用全新的底部菜单栏样式，参考App Store的设计",
				"给部分操作添加了弹窗反馈，不会静默失败（未完待续）",
				"用户空间界面可以直接关注，不用再点到视频页面",
			],
			feature: [
				"评论区列表展示、楼中楼展示",
				"评论回复、点赞功能",
				"添加新手指引，防止类似于双列展示的功能被忽略",
			],
			bugfix: [
				"修复了视频详情页无法收藏视频的问题",
				"其他的一些小问题修复",
			]
		},
	},
	{
		version: "公测版",
		build: 14,
		date: "2025-10-20",
		updates: {
			improvement: [
				"MiniBili的观看记录可以同步到官方",
				"重新整理设置界面，去掉占位不能用的设置项",
			],
			feature: [
				"支持设置为隐身模式（不同步观看记录）",
				"支持获取视频合集",
			],
			bugfix: [
				"修复夜间模式个人资料卡片背景色异常问题",
			]
		},
	},
	{
		version: "公测版",
		build: 13,
		date: "2025-10-19",
		updates: {
			feature: [
				"可以查看UP主空间（投稿、动态）",
			],
			bugfix: [
				"修复视频页关注按钮颜色异常问题",
			]
		},
	},
	{
		version: "公测版",
		build: 12,
		date: "2025-10-18",
		updates: {
			improvement: [
				"iPhone和iPad均支持二维码登录",
			]
		},
	},
	{
		version: "公测版",
		build: 11,
		date: "2025-10-17",
		updates: {
			improvement: [
				"支持全球手机号登录",
				"优化首页掉帧问题（未完善）",
			],
			feature: [
				"现在可以关注、取关up",
				"添加黑暗模式的Logo",
				"显示更多缓存管理项",
			]
		},
	},
	{
		version: "公测版",
		build: 10,
		date: "2025-10-16",
		updates: {
			improvement: [
				"个人信息页UI优化",
				"视频详情页UI优化",
			],
			feature: [
				"自定义双列模式下，卡片显示的信息",
				"画中画模式",
				"视频是竖屏，全屏自动竖屏；视频是横屏，全屏自动横屏，此功能在手机设定方向锁定时依旧生效",
			]
		},
	},
	{
		version: "公测版",
		build: 7,
		date: "2025-10-15",
		updates: {
			bugfix: [
				"全屏幕下长按无法2倍速",
				"搜索结果页无法正确显示UP主头像",
			],
			improvement: [
				"部分数据添加缓存",
			],
			feature: [
				"在系统锁定方向的状态下，点击视频全屏，自动横屏播放",
				"可以设置视频列表是单列还是双列",
				"主题设置",
				"视频缓存（游客模式也可以）",
				"缓存视频管理",
			]
		},
	},
	{
		version: "公测版",
		build: 5,
		date: "2025-10-14",
		updates: {
			bugfix: [
				"全屏播放状态异常",
				"视频播放进度条意外重置",
			],
			improvement: [
				"优化了一点弹幕问题",
			],
			feature: [
				"支持长按视频2倍速播放"
			]
		},
	},
	{
		version: "公测版",
		build: 4,
		date: "2025-10-13",
		updates: {
			bugfix: [
				"某些视频播放没有声音",
			],
			feature: [
				"可以在视频详情页点赞"
			]
		},
	},
	{
		version: "公测版",
		build: 3,
		date: "2025-10-12",
		updates: {
			bugfix: [
				"搜索页无法加载视频封面",
				"搜索页返回热门页的逻辑错误",
			],
			improvement: [
				"添加日志记录"
			]
		},
	},
	{
		version: "公测版",
		build: 2,
		date: "2025-10-12",
		title: "🎉 MiniBili 正式发布！感谢大家的支持与期待！",
		updates: {
			feature: [
				"首次发布 - 支持视频播放、搜索、动态、历史记录等核心功能",
				"完美适配 iPhone",
				"深色模式支持，自动跟随系统设置",
			],
		},
	},
];
