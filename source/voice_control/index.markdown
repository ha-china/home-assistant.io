---
title: "Assist - 通过 Home Assistant 与您的智能家居对话"
description: "Assist 是内置在 Home Assistant 中的语音助手。它可以完全在您自己的硬件上运行，因此您的语音指令保持私密。"
related:
  - docs: /voice_control/android/
    title: Android 上的 Assist
  - docs: /voice_control/apple/
    title: Apple 设备上的 Assist
  - docs: /voice_control/thirteen-usd-voice-remote/
    title: 使用 ESPHome 设备制作 13 美元的语音遥控器
  - docs: /voice_control/best_practices/
    title: Assist 的最佳实践
  - url: https://www.nabucasa.com/config/assist/
    title: Home Assistant Link
  - url: https://support.nabucasa.com/hc/categories/24451727188125
    title: Voice Preview Edition
---

Assist 是内置在 Home Assistant 中的语音助手。它让您可以用自然语言控制智能家居，并且可以完全在您自己的硬件上运行，因此您的语音指令保持私密。Assist 可在 Home Assistant Companion 应用中使用，也可在专用语音硬件（如 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)）上使用，还可以在您使用 [ESPHome](https://www.esphome.io/components/voice_assistant/) 自行构建的设备上使用。

在仪表盘右上角寻找 Assist 图标 <img src='/home-assistant/images/assist/assist-icon.svg' alt='Assist icon' style='height: 32px' class='no-shadow'>，即可立即试用。

Assist 构建在开放的语音基础之上，并由我们社区贡献的知识提供支持。它可以在本地工作，或者如果您愿意，也可以使用最新的大型语言模型来处理更对话式的请求。

<lite-youtube videoid="XF53wUbeLxA" videotitle="Voice at Home Assistant"></lite-youtube>

## 入门

当您配置专为 Home Assistant 制作的语音助手硬件时，它会使用向导帮助您配置系统并开始使用语音。

我们推荐的语音助手硬件是 [Home Assistant Voice Preview Edition](/home-assistant/voice-pe/)。

如果您的硬件不支持我们的向导，请不要担心。以下是根据您计划处理语音的方式（本地处理，或使用 Home Assistant Link 语音服务）提供的两份详细指南：

- [我计划在本地处理我的语音](/home-assistant/voice_control/voice_remote_local_assistant/)
- [我计划使用 Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/)（推荐，因为它最简单）

## Assist 的工作原理

当您对 Assist 说话或输入内容时，一个[助手（assistant）](#assistants)会处理您的请求。该助手使用[对话代理（conversation agent）](#conversation-agents)来理解请求并决定要做什么。

### 助手

助手是 Assist 的一种配置，拥有自己的名称、语言和[对话代理](#conversation-agents)。助手还可以使用 {% term "speech-to-text" %} 来理解口头请求，并使用 {% term "text-to-speech" %} 来大声回复。例如，[Home Assistant Link](/home-assistant/voice_control/voice_remote_cloud_assistant/) 同时提供这两者。您也可以在您自己的硬件上[在本地运行这两者](/home-assistant/voice_control/voice_remote_local_assistant/)。您可以在 {% my voice_assistants title="**Settings** > **Voice assistants**" %} 下设置多个助手。例如，您可以有一个英语助手和一个德语助手。

### 对话代理

对话代理理解您的请求并决定要做什么。[内置对话代理](/home-assistant/integrations/conversation/)名为 **Home Assistant**。它在本地运行，能够理解[内置句子](/home-assistant/voice_control/builtin_sentences/)和您自己的[自定义句子](/home-assistant/voice_control/custom_sentences/)。例如，它能理解"打开厨房的灯"。

[AI 集成](/home-assistant/integrations/category/ai_voice/ai_models/)添加了使用 AI 的对话代理。例如，[OpenAI](/home-assistant/integrations/openai_conversation/) 和 [Ollama](/home-assistant/integrations/ollama/) 会添加此类对话代理。这些对话代理能理解措辞更自由的请求，并且可以使用 {% term "AI tools" %}。例如，借助 AI 工具，对话代理可以告诉您客厅的温度。有关 Home Assistant 提供的 AI 工具，请参阅 [LLM 集成](/home-assistant/integrations/llm/)。

如果您在助手中开启了 **Prefer handling commands locally**（优先在本地处理指令），内置对话代理会先尝试处理每条指令。只有它无法理解的指令才会发送给 AI 对话代理。如果内置对话代理找不到相关实体，关于您家中状态的问题也会发送给 AI 对话代理。例如，当厨房没有任何灯暴露给 Assist 时，询问"厨房有灯开着吗？"。

### 语音卫星设备

语音卫星设备（voice satellite）是一种带有麦克风的设备，用于与 Assist 对话。例如，[Home Assistant Voice Preview Edition](/home-assistant/voice-pe/) 就是一个语音卫星设备。其他示例还有模拟电话以及您使用 ESPHome 自行构建的设备。有关更多选项，请参阅[扩展与实验](#expand-and-experiment)。许多语音卫星设备在您说出[唤醒词（wake word）](/home-assistant/voice_control/about_wake_word/)（例如"Okay Nabu"）时开始监听。

与浏览器或 {% term "Home Assistant Companion app" %} 不同，语音卫星设备不会登录到用户账户。因此它的[助手](#assistants)无法使用[仅对管理员有效](/home-assistant/integrations/llm/#sets-of-ai-tools)的 {% term "AI tools" %}。例如，它可以打开灯，但无法读取您的日志。如果该助手的对话代理也选择了 **Home Assistant** 这套 AI 工具，那么来自语音卫星设备的每个请求都会失败。在这种情况下，语音卫星设备也无法打开灯。

## 扩展与实验

一旦您的设置启动并运行，并遵循了[最佳实践](/home-assistant/voice_control/best_practices)，请查看我们为[扩展您的 Assist 设置](/home-assistant/voice_control/expanding_assist)找到的所有可能性，并进一步尝试不同的设置，例如[唤醒词](/home-assistant/voice_control/about_wake_word/)。您想与超级马里奥对话吗？或者其他角色？如果您想让 Assist 以有趣的方式回应，您可以创建一个具有 [AI 个性](/home-assistant/voice_control/assist_create_open_ai_personality/)的助手。

要进一步改进您的设置，请尝试构建其他语音助手卫星设备，让您可以在所有房间中添加带唤醒词的 Assist：

- 在您的 Android 手机上启用[唤醒词检测](/home-assistant/voice_control/android/#using-wake-word-detection-on-android)，通过说"Hey Jarvis"或"Hey Nabu"来免提激活 Assist，即使手机处于锁定状态也可以。

- 您可以使用 [ESPHome](https://www.esphome.io/components/voice_assistant/) 基于廉价的 ESP32 微控制器创建您自己出色的语音助手卫星设备，就像 [@piitaya](https://github.com/piitaya) 用他的 3D 打印 R5 机器人所做的那样。按照我们的教程，[只需 13 美元即可创建您自己的设备](/home-assistant/voice_control/thirteen-usd-voice-remote/)。

- 另一个替代的语音卫星设备解决方案是实验性的 [Linux-Voice-Assistant](https://github.com/OHF-Voice/linux-voice-assistant) 项目，它使用 [ESPHome](https://www.esphome.io/components/voice_assistant/) 协议。它允许您构建一个基于 Linux 的语音助手智能音箱，可在任何能够处理本地设备端音频处理的 x64 或 ARM64 硬件上运行。这种方式为自定义提供了更大的灵活性。由于它运行在完整的 Linux 系统上，它还让您可以在同一卫星设备上使用多得多的本地计算资源来运行附加功能和其他集成。在 HAOS 上，如果您的 Home Assistant 机器连接了麦克风和扬声器，您可以使用 [Assist Satellite](https://github.com/OHF-Voice/apps/tree/main/assist_satellite) 应用运行它。

- 如果您对不总是监听的语音助手感兴趣，可以考虑在模拟电话上使用 Assist。它只在您拿起听筒时才会监听，且回复只有您能听到。按照我们的教程创建您自己的[模拟电话语音助手](/home-assistant/voice_control/worlds-most-private-voice-assistant/)。

## 支持的语言和句子

Assist 旨在支持比其他语音助手更多的语言，但这仍是一项进行中的工作，我们需要您的帮助。

<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/bluzky/nice-select2@2.1.0/dist/css/nice-select2.css" integrity="sha384-LPh4ytLNuALl70+0CMnq0sP1tXQpGPWbSCH8/zknn1okTVRKHvyDGUg80R568fXO" crossorigin="anonymous">
<script src="https://cdn.jsdelivr.net/gh/bluzky/nice-select2@2.1.0/dist/js/nice-select2.js" integrity="sha384-efeEfE1PkalgBRHHJ3qv56R1qnZhbbpil0g7lyf+5MOqiWYw579wZUNTTwjH5jjn" crossorigin="anonymous"></script>

<div class="language-card">
	<div class="form-title h3">在此查看支持的语言</div>
	<div class="input-wrapper">
		<select id="language-select">
			<option data-display="Select">选择您的语言</option>
			<option value="af-ZA">南非荷兰语</option>
			<option value="sq-AL">阿尔巴尼亚语</option>
			<option value="am-ET">阿姆哈拉语</option>
			<option value="ar-JO">阿拉伯语</option>
			<option value="hy-AM">亚美尼亚语</option>
			<option value="az-AZ">阿塞拜疆语</option>
			<option value="eu-ES">巴斯克语</option>
			<option value="bn-IN">孟加拉语</option>
			<option value="bs-BA">波斯尼亚语</option>
			<option value="bg-BG">保加利亚语</option>
			<option value="my-MM">缅甸语</option>
			<option value="yue-CN">粤语</option>
			<option value="ca-ES">加泰罗尼亚语</option>
			<option value="zh-HK">中文（粤语）</option>
			<option value="zh-CN">中文（普通话）</option>
			<option value="hr-HR">克罗地亚语</option>
			<option value="cs-CZ">捷克语</option>
			<option value="da-DK">丹麦语</option>
			<option value="nl-BE">荷兰语</option>
			<option value="en-US">英语</option>
			<option value="et-EE">爱沙尼亚语</option>
			<option value="fil-PH">菲律宾语</option>
			<option value="fi-FI">芬兰语</option>
			<option value="fr-FR">法语</option>
			<option value="gl-ES">加利西亚语</option>
			<option value="ka-GE">格鲁吉亚语</option>
			<option value="de-DE">德语</option>
			<option value="el-GR">希腊语</option>
			<option value="gu-IN">古吉拉特语</option>
			<option value="he-IL">希伯来语</option>
			<option value="hi-IN">印地语</option>
			<option value="hu-HU">匈牙利语</option>
			<option value="is-IS">冰岛语</option>
			<option value="id-ID">印尼语</option>
			<option value="ga-IE">爱尔兰语</option>
			<option value="it-IT">意大利语</option>
			<option value="ja-JP">日语</option>
			<option value="jv-ID">爪哇语</option>
			<option value="kn-IN">卡纳达语</option>
			<option value="kk-KZ">哈萨克语</option>
			<option value="km-KH">高棉语</option>
			<option value="ko-KR">韩语</option>
			<option value="lo-LA">老挝语</option>
			<option value="lv-LV">拉脱维亚语</option>
			<option value="lt-LT">立陶宛语</option>
			<option value="lb-LU">卢森堡语</option>
			<option value="mk-MK">马其顿语</option>
			<option value="ms-MY">马来语</option>
			<option value="ml-IN">马拉雅拉姆语</option>
			<option value="mt-MT">马耳他语</option>
			<option value="mr-IN">马拉地语</option>
			<option value="mn-MN">蒙古语</option>
			<option value="ne-NP">尼泊尔语</option>
			<option value="nb-NO">挪威语（书面语）</option>
			<option value="ps-AF">普什图语</option>
			<option value="fa-IR">波斯语</option>
			<option value="pl-PL">波兰语</option>
			<option value="pt-BR">葡萄牙语</option>
			<option value="ro-RO">罗马尼亚语</option>
			<option value="ru-RU">俄语</option>
			<option value="sr-RS">塞尔维亚语</option>
			<option value="wuu-CN">上海话</option>
			<option value="si-LK">僧伽罗语</option>
			<option value="sk-SK">斯洛伐克语</option>
			<option value="sl-SI">斯洛文尼亚语</option>
			<option value="so-SO">索马里语</option>
			<option value="es-ES">西班牙语</option>
			<option value="su-ID">巽他语</option>
			<option value="sw-KE">斯瓦希里语</option>
			<option value="sw-TZ">斯瓦希里语</option>
			<option value="sv-SE">瑞典语</option>
			<option value="ta-IN">泰米尔语</option>
			<option value="te-IN">泰卢固语</option>
			<option value="th-TH">泰语</option>
			<option value="tr-TR">土耳其语</option>
			<option value="uk-UA">乌克兰语</option>
			<option value="ur-IN">乌尔都语</option>
			<option value="uz-UZ">乌兹别克语</option>
			<option value="vi-VN">越南语</option>
			<option value="cy-GB">威尔士语</option>
			<option value="zu-ZA">祖鲁语</option>
		</select>
	</div>
	<div class="supported-cards">
		<div class="supported-card local warning" data-state="3">
			<div class="heading">
				<span>本地</span>
			</div>
			<div class="state-bar">
				<span></span><span></span><span></span>
			</div>
			<div class="info state-0">不支持</div>
			<div class="info state-1">需要更多工作</div>
			<div class="info state-2">可用</div>
			<div class="info state-3">完全支持</div>
		</div>
		<div class="supported-card cloud check" data-state="-1">
			<div class="heading">
				<span>Home Assistant Link</span>
			</div>
			<div class="state-bar">
				<span></span><span></span><span></span>
			</div>
			<div class="info state-0">不支持</div>
			<div class="info state-1">需要更多工作</div>
			<div class="info state-2">可用</div>
			<div class="info state-3">完全支持</div>
		</div>
	</div>
</div>

<style>
.nice-select {
	--grid-width: 6;
	box-shadow: 0 4px 12px 0px rgba(0, 35, 50, 0.2);
	border: unset;
	border-radius: 40px;
	line-height: 40px;
	height: 40px;
	width: 100%;
	max-width: calc(var(--grid-width) * var(--grid-m));

	.list {
		margin: 0;
	}
}

.language-card {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background-color: #ffffff;
	border-radius: 20px;
	padding: 30px 20px 40px 20px;
	height: calc(var(--grid-m) * 16);
	text-align: center;

	.input-wrapper{
		select{
			visibility: hidden;
			position: absolute;
		}
	}

	.supported-cards {
		display: flex;
		gap: 20px 40px;
		flex-wrap: wrap;
		width: 100%;
		margin-top: 40px;
		justify-content: center;
	}

	.supported-card {
		border-radius: 12px;
		align-items: center;
		color: #002332;
		display: flex;
		flex-direction: column;
		gap: 8px;
		height: 74px;
		/* margin-top: 19px; */
		max-width: 170px;
		margin: 0 12px;
		opacity: 1;
		position: relative;
		transition: border-color 0.2s, background-color 0.2s, opacity 0.2s;
		width: 100%;
		.heading {
			align-items: center;
			display: flex;
			gap: 12px;
			line-height: 1;
		}

		.heading span {
			font-size: 1rem;
			font-weight: 600;
		}

		.info {
			display: none;
			color: #4f606e;
			font-size: 0.75rem;
		}

		.state-bar {
			height: 4px;
			position: relative;
			display: flex;
			max-width: 166px;
			width: 100%;
			gap: 4px;
			margin: 10px 0;
		}

		.state-bar span {
			flex-grow: 1;
			flex-basis: 0;
			height: 4px;
			border-radius: 4px;
			position: relative;
			background-color: #e2e2e5;
		}

		.state-bar span:after {
			content: "";
			position: absolute;
			inset: 0;
			opacity: 0;
			transition: opacity 0.5s ease-out;
		}

		&[data-state="1"] .state-bar span:nth-child(1):after,
		&[data-state="2"] .state-bar span:nth-child(1):after,
		&[data-state="3"] .state-bar span:nth-child(1):after {
			background: linear-gradient(90deg, #ba1b1b 0%, #ff6b02 100%);
			opacity: 1;
		}

		&[data-state="2"] .state-bar span:nth-child(2):after,
		&[data-state="3"] .state-bar span:nth-child(2):after {
			background: linear-gradient(90deg, #ff6b02 0%, #fe0 100%);
			opacity: 1;
		}

		&[data-state="3"] .state-bar span:nth-child(3):after {
			background: linear-gradient(90deg, #fe0 0%, #16f3be 100%);
			opacity: 1;
		}

		.state-bar:before {
			content: "";
			background-color: #ffffff;
			width: 28px;
			height: 28px;
			border-radius: 50%;
			position: absolute;
			top: -12px;
			left: -12px;
			border: 1px solid #e2e2e5;
			transition: left 0.5s ease-out, background-color 0.5s ease-out;
			z-index: 1;
		}

		.state-bar:after {
			content: "";
			background-color: red;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			position: absolute;
			top: -2px;
			left: -2px;
			transition: left 0.5s ease-out, background-color 0.5s ease-out;
			z-index: 1;
		}

		&[data-state="0"] .info.state-0 {
			display: block;
		}

		&[data-state="0"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 0));
		}

		&[data-state="0"] .state-bar:after {
			background-color: #ba1b1b;
			left: calc(-4px + ((100% / 3) * 0));
		}

		&[data-state="1"] .info.state-1 {
			display: block;
		}

		&[data-state="1"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 1));
		}

		&[data-state="1"] .state-bar:after {
			background-color: #ff6b02;
			left: calc(-4px + ((100% / 3) * 1));
		}

		&[data-state="1"] .state-bar:after {
		}

		&[data-state="2"] .info.state-2 {
			display: block;
		}

		&[data-state="2"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 2));
		}

		&[data-state="2"] .state-bar:after {
			background-color: #fe0;
			left: calc(-4px + ((100% / 3) * 2));
		}

		&[data-state="3"] .info.state-3 {
			display: block;
		}

		&[data-state="3"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 3));
		}

		&[data-state="3"] .state-bar:after {
			background-color: #16f3be;
			left: calc(-4px + ((100% / 3) * 3));
		}
	}
}
</style>
<script>
document.addEventListener("DOMContentLoaded", function () {
	registerNiceSelect();
	registerLanguageSelectChange();
});

let languageSelect = null;
function registerNiceSelect() {
	languageSelect = NiceSelect.bind(
		document.querySelector("select#language-select"),
		{ searchable: true }
	);
}

function registerLanguageSelectChange() {
	const browserLocale = navigator.language || navigator.userLanguage;

	updateLanguageSupports(browserLocale);

	document
		.querySelector("#language-select")
		.addEventListener("change", function (e) {
			updateLanguageSupports(e.target.value);
		});
}

function updateLanguageSupports(locale = null) {
	let data = {
		"af-ZA": [0, 0],
		"am-ET": [0, 0],
		"ar-JO": [0, 2],
		"az-AZ": [0, 0],
		"bg-BG": [0, 2],
		"bn-IN": [0, 0],
		"bs-BA": [0, 0],
		"ca-ES": [0, 3],
		"cs-CZ": [0, 1],
		"cy-GB": [0, 0],
		"da-DK": [0, 2],
		"de-DE": [3, 3],
		"el-GR": [0, 1],
		"en-US": [3, 3],
		"es-ES": [3, 3],
		"et-EE": [0, 1],
		"eu-ES": [0, 1],
		"fa-IR": [0, 1],
		"fi-FI": [0, 3],
		"fil-PH": [0, 0],
		"fr-FR": [0, 3],
		"ga-IE": [0, 0],
		"gl-ES": [0, 2],
		"gu-IN": [0, 0],
		"he-IL": [0, 2],
		"hi-IN": [0, 0],
		"hr-HR": [0, 3],
		"hu-HU": [0, 3],
		"hy-AM": [0, 0],
		"id-ID": [0, 1],
		"is-IS": [0, 1],
		"it-IT": [2, 2],
		"ja-JP": [0, 0],
		"jv-ID": [0, 0],
		"ka-GE": [0, 1],
		"kk-KZ": [0, 0],
		"km-KH": [0, 0],
		"kn-IN": [0, 0],
		"ko-KR": [0, 1],
		"lb-LU": [0, 0],
		"lo-LA": [0, 0],
		"lt-LT": [0, 1],
		"lv-LV": [0, 1],
		"mk-MK": [0, 0],
		"ml-IN": [0, 1],
		"mn-MN": [0, 0],
		"mr-IN": [0, 0],
		"ms-MY": [0, 1],
		"mt-MT": [0, 0],
		"my-MM": [0, 0],
		"nb-NO": [0, 3],
		"ne-NP": [0, 0],
		"nl-BE": [0, 3],
		"pl-PL": [0, 3],
		"ps-AF": [0, 0],
		"pt-BR": [3, 3],
		"ro-RO": [0, 3],
		"ru-RU": [2, 2],
		"si-LK": [0, 0],
		"sk-SK": [0, 1],
		"sl-SI": [0, 2],
		"so-SO": [0, 0],
		"sq-AL": [0, 0],
		"sr-RS": [0, 1],
		"su-ID": [0, 0],
		"sv-SE": [0, 2],
		"sw-KE": [0, 0],
		"sw-TZ": [0, 0],
		"ta-IN": [0, 0],
		"te-IN": [0, 1],
		"th-TH": [0, 1],
		"tr-TR": [0, 1],
		"uk-UA": [0, 2],
		"ur-IN": [0, 0],
		"uz-UZ": [0, 0],
		"vi-VN": [0, 1],
		"wuu-CN": [0, 0],
		"yue-CN": [0, 0],
		"zh-CN": [0, 1],
		"zh-HK": [0, 2],
		"zu-ZA": [0, 0]
	};

	let elems = document.querySelectorAll(".supported-cards .supported-card");
	if (!elems) return;

	let supports = data[locale];
	let foundLocale = locale;
	if (!supports) {
		Object.keys(data).forEach((key) => {
			if (key.split("-")[0] === locale.split("-")[0]) {
				supports = data[key];
				foundLocale = key;
			}
		});
	}
	if (!supports) return;

	document.querySelector("#language-select").value = foundLocale;
	languageSelect.update();

	elems.forEach((elem) => elem.setAttribute("data-state", "-1"));

	elems.forEach((elem, index) => {
		// set data-state to the value of the value
		elem.setAttribute("data-state", supports[index]);
	});
}
</script>


Assist 已经支持广泛的[语言](https://contributors.home-assistant.io/translate/voice/languages/)。使用[内置句子](/home-assistant/voice_control/builtin_sentences)来控制实体和区域，或者[创建您自己的句子](/home-assistant/voice_control/custom_sentences/)。


Assist 没有理解您的句子？[为它做出贡献](/home-assistant/voice_control/contribute-voice)。

_Assist 于 Home Assistant 2023.2 中推出。_
