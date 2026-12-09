---
title: "Home Assistant 0.45：自动化编辑器、Z-Wave 面板、OCR"
description: "新增 AXIS 和 Keene 支持、PiFace、Raspihats 以及 Datadog 集成"
date: 2017-05-20 13:00:00 +0000
date_formatted: "May 20, 2017"
author:
  - Paulus Schoutsen
  - Fabian Affolter
author_twitter: balloob
categories:
- Release-Notes
- Core
og_image: /images/blog/2017-05-0.45/components.png
---

<a href='/home-assistant/integrations/#version/0.45'><img src='/home-assistant/images/blog/2017-05-0.45/components.png' style='border: 0;box-shadow: none;'></a>

欢迎来到 Home Assistant 又一次精彩的发布！虽然一些贡献者和用户正在参加 PyCon US 2017，我们依然成功完成了这个出色的版本！

本次发布的第一个功能是大家期待已久的：自动化编辑器！它仍处于实验阶段——许多功能还在完善中——但它已经可以使用了！你可以创建新的自动化（automation），也可以编辑现有的自动化。如果你是从全新的配置开始，那么一切就绪。否则，请查看[这些说明](/home-assistant/docs/automation/editor/)，让你的自动化准备好在用户界面中进行编辑。

<p class='img'>
  <img src='/home-assistant/images/blog/2017-05-0.45/trigger.png' />
</p>

观看来自 [BRUHautomation](http://www.bruhautomation.com/) 的 [Ben](https://twitter.com/BRUHautomation) 制作的[视频](https://youtu.be/0j_hWdCTip4)，看看新版本的实际效果。

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/0j_hWdCTip4" frameborder="0" allowfullscreen></iframe>
</div>

由于编辑器还是实验性的，存在一些限制。包括：Chrome/Chromium 是唯一支持的浏览器、我们并不支持所有的触发器（trigger）和动作（action），而且尚不支持条件（condition）。但基础已经打好，所以如果你想为此做出贡献，快来帮忙吧！

在 Z-Wave 方面发生了不少事情。最重要的是，感谢 [@turbokongen]，我们对 Z-Wave 面板进行了重大扩展！你现在可以修改配置参数并管理你的设备了。

<p class='img'>
  <img src='/home-assistant/images/blog/2017-05-0.45/zwave.png' />
</p>
感谢 Python Open Z-Wave 团队的工作，我们现在可以按需从 PyPi 安装它！不再需要自己预先编译。这应该能保证我们使用的 Python Open Z-Wave 版本与代码所期望的一致。

{% warning %}

如果你在 Open Z-Wave 的 `options.xml` 中设置了安全密钥，请将 `options.xml` 复制到你的 Home Assistant 配置目录中。这是选项唯一会被持久化保存的地方。

{% endwarning %}

除此之外，[@armills] 带头努力，成功让 Z-Wave 实现了完整的测试覆盖率！感谢所有的辛勤付出！

本次发布还包含两个集成（integration），可以帮助你让非智能设备变得更智能一点。[ `file` 传感器][sensor.file docs]和 [`seven_segments` OCR 图像处理平台][image_processing.seven_segments docs]。前者只是读取一个由日志记录器等工具创建的纯文本文件。后者则从一张显示七段数码管的截取图像中提取数值。

<p class='img'>
  <img src='/home-assistant/images/blog/2017-05-0.45/power-meter.png' />
</p>

最后同样重要的是，我们的 Docker 镜像现在基于 Python 3.6。这个版本比 Python 3.5 更快、内存占用更少。赚到了！

如果你正在使用我们的[实验性 Hass.io 镜像][hass.io]，我们在面板的提供方式上做了一个破坏性变更。如果你已有安装，请确保在更新 Home Assistant 之前先将 Supervisor 更新到最新版本。如果你打算烧录新的 Hass.io 镜像，请确保只烧录[安装页面][hass.io-install]上链接的新 0.8 镜像。

[hass.io]: https://community.home-assistant.io/t/introducing-hass-io/17296
[hass.io-install]: /hassio/installation/

## 新增集成

- 新增 raspihats 组件（[@florincosta] - [#7392]）（[raspihats docs]）（new-platform）
- 新增 datadog 组件（[@nunofgs] - [#7158]）（[datadog docs]）（new-platform）
- 新增自动化配置面板支持（[@balloob] - [#7509]）（[config.automation docs]）（new-platform）
- Z-Wave 面板 API（[@turbokongen] - [#7456]）（[zwave docs]）（[zwave.api docs]）（new-platform）
- myStrom 按钮支持（[@fabaff] - [#7099]）（[binary_sensor.mystrom docs]）（new-platform）
- 支持 PiFace Digital I/O 模块（[@basschipper] - [#7494]）（[rpi_pfio docs]）（[binary_sensor.rpi_pfio docs]）（[switch.rpi_pfio docs]）（new-platform）
- 新增 raspihats 二进制传感器（[@florincosta] - [#7508]）（[binary_sensor.raspihats docs]）（new-platform）
- 支持 lutron serena 窗帘（[@gurumitts] - [#7565]）（[lutron_caseta docs]）（[cover.lutron_caseta docs]）（new-platform）
- 为 sensor 和 remote 平台新增 Kira 组件（[@stu-gott] - [#7479]）（[kira docs]）（[remote.kira docs]）（[sensor.kira docs]）（new-platform）
- 文件传感器（[@fabaff] - [#7569]）（[sensor.file docs]）（new-platform）
- 七段数码管 OCR 图像处理（[@fabaff] - [#7632]）（[image_processing.seven_segments docs]）（new-platform）
- Axis 组件（[@Kane610] - [#7381]）（[axis docs]）（new-platform）

## 0.45.1 版本 - 5 月 22 日

- 修复 telegram 聊天（[@azogue] - [#7689]）（[notify.telegram docs]）（[telegram_bot docs]）
- 修复网络流媒体的播放控制（[@cgtobi] - [#7683]）（[media_player.volumio docs]）
- device_tracker.ubus：处理空结果（[@tobygray] - [#7673]）（[device_tracker.ubus docs]）
- 允许在没有认证的情况下获取 hass.io 面板（[@balloob] - [#7714]）（[hassio docs]）

## 如果你需要帮助……
……请随时使用我们非常活跃的[论坛][forum]，或者加入我们的[聊天][discord]。发布说明已启用评论，但更建议你使用前述的沟通渠道。谢谢。

## 报告问题
遇到了本次发布引入的问题？请在我们的[问题追踪器][issue]中报告。请确保填写问题模板中的所有字段。

## 向后不兼容的变更

- PyPI Openzwave（[@JshWright] - [#7415]）（[zwave docs]）（breaking change）
- 移除事件自动化对 `homeassistant_start` 的监听（[@balloob] - [#7474]）（[automation.event docs]）（breaking change）

<!--more-->
## 全部变更

- 将 hass 添加到 rfxtrx 对象（[@danielhiversen] - [#6844]）
- 新增 raspihats 组件（[@florincosta] - [#7392]）（[raspihats docs]）（new-platform）
- sensor.envirophat：添加缺失的依赖（[@imrehg] - [#7451]）（[sensor.envirophat docs]）
- PyPI Openzwave（[@JshWright] - [#7415]）（[zwave docs]）（breaking change）
- 新增 datadog 组件（[@nunofgs] - [#7158]）
- 为弃用辅助函数添加测试（[@armills] - [#7452]）
- Weather Underground 的预报功能（[@pezinek] - [#7062]）（[sensor.wunderground docs]）
- sensor.envirophat：添加缺失的依赖（[@imrehg] - [#7451]）（[sensor.envirophat docs]）
- 将 russound、pymysensors 和 pocketcasts 切换到 pypi（[@andrey-git] - [#7449]）
- 将 pymysensors 升级到 0.10.0（[@MartinHjelmare] - [#7469]）
- 将 Dockerfile 升级到 Python 3.6（[@balloob] - [#7471]）
- 仅测试依赖项（[@balloob] - [#7472]）
- 更新到 pyunifi 2.12（[@finish06] - [#7468]）（[device_tracker.unifi docs]）
- 移除事件自动化对 homeassistant_start 的监听（[@balloob] - [#7474]）（[automation.event docs]）（breaking change）
- 修复 plant 的 MIN_TEMPERATURE、MAX_TEMPERATURE 校验（[@frog32] - [#7476]）（[plant docs]）
- Weather Underground 的预报功能（[@pezinek] - [#7062]）（[sensor.wunderground docs]）
- 将 pymysensors 升级到 0.10.0（[@MartinHjelmare] - [#7469]）
- 修复 plant 的 MIN_TEMPERATURE、MAX_TEMPERATURE 校验（[@frog32] - [#7476]）（[plant docs]）
- 更新到 pyunifi 2.12（[@finish06] - [#7468]）（[device_tracker.unifi docs]）
- 依赖项使用 pypi（[@gurumitts] - [#7485]）（[lutron_caseta docs]）
- 0.44.2（[@balloob] - [#7488]）
- LIFX：避免越界的 hue 中止 colorloop 效果（[@amelchio] - [#7495]）
- 将 async_timeout 升级到 1.2.1（[@fabaff] - [#7490]）
- 防止打印数据包。（[@aequitas] - [#7492]）（[rflink docs]）
- 将 beautifulsoup4 升级到 4.6.0（[@fabaff] - [#7491]）（[sensor.scrape docs]）
- 将 onkyo 切换到 pypi（[@andrey-git] - [#7497]）（[media_player.onkyo docs]）
- 修复检查已删除音源时潜在的 AttributeError（[@scarface-4711] - [#7502]）（[media_player.denonavr docs]）
- 重构 sun 组件以提高正确性（[@armills] - [#7295]）
- 仅当当前状态为 "playing" 时，新音源才强制 "play"（[@abmantis] - [#7506]）（[media_player.spotify docs]）
- 修正 spotify 随机播放状态的获取（[@andersonshatch] - [#7505]）（[media_player.spotify docs]）
- 修复 sonos 睡眠定时器（[@frog32] - [#7503]）（[media_player.sonos docs]）
- 新增自动化配置面板支持（[@balloob] - [#7509]）（[automation docs]）（[config.automation docs]）（[config docs]）（new-platform）
- Z-Wave 面板 API（[@turbokongen] - [#7456]）（[zwave docs]）（[zwave.api docs]）（new-platform）
- 将 docker 开发环境更新到 python3.6（[@frog32] - [#7520]）
- 将 basicmodem 和 python-roku 切换到 pypi（[@andrey-git] - [#7514]）（[media_player.roku docs]）（[sensor.modem_callerid docs]）
- sensor.envirophat：如果硬件未连接则不设置平台（[@imrehg] - [#7438]）（[sensor.envirophat docs]）
- Telegram Bot 增强：回调查询和新的通知服务（[@azogue] - [#7454]）（[telegram_bot docs]）（[notify.telegram docs]）（[telegram_bot.polling docs]）（[telegram_bot.services.yaml docs]）（[telegram_bot.webhooks docs]）
- 为 uvc 组件添加密码参数（[@nunofgs] - [#7499]）（[camera.uvc docs]）
- 不直接与 hass 交互（[@fabaff] - [#7099]）（[binary_sensor.mystrom docs]）（new-platform）
- 支持 PiFace Digital I/O 模块（[@basschipper] - [#7494]）（[rpi_pfio docs]）（[binary_sensor.rpi_pfio docs]）（[switch.rpi_pfio docs]）（new-platform）
- 将 limitlessled 升级到 1.0.7（[@corneyl] - [#7525]）（[light.limitlessled docs]）
- 更新文档字符串和日志消息（[@fabaff] - [#7526]）（[light.blinksticklight docs]）（[light.enocean docs]）（[light.flux_led docs]）（[light.insteon_local docs]）（[light.insteon_plm docs]）（[light.isy994 docs]）（[light.limitlessled docs]）（[light.mystrom docs]）
- 尝试请求 current_location 的 Automatic 权限范围（[@armills] - [#7447]）
- 新增 myStrom 二进制传感器（[@fabaff] - [#7530]）
- 添加 not-context-manager（[@fabaff] - [#7523]）
- 线程安全的 configurator（[@Kane610] - [#7536]）（[configurator docs]）
- 修复 #7459（[@deftdawg] - [#7544]）（[alexa docs]）
- 将 sendgrid 升级到 4.1.0（[@fabaff] - [#7538]）（[notify.sendgrid docs]）
- 自动版本号提升（[@armills] - [#7555]）
- 将 dweepy 升级到 0.3.0（[@fabaff] - [#7550]）（[dweet docs]）（[sensor.dweet docs]）
- 为 NZBGet 传感器添加 SSL 支持（[@tboyce021] - [#7553]）（[sensor.nzbget docs]）
- 开发模式下不安装所有依赖项（[@balloob] - [#7548]）
- 在 logbook 中隐藏 proximity 更新（[@armills] - [#7549]）（[logbook docs]）
- 开发模式下只安装 tox（[@balloob] - [#7557]）
- 支持 Microsoft face 组件添加不同的服务器位置（[@tsvi] - [#7532]）（[microsoft_face docs]）
- 在 Sensibo Climate 中将摆风和风扇级别视为可选。（[@andrey-git] - [#7560]）（[climate.sensibo docs]）
- LIFX：添加 lifx_set_state 服务调用（[@amelchio] - [#7552]）（[light.lifx docs]）
- 新增 raspihats 二进制传感器（[@florincosta] - [#7508]）（[binary_sensor.raspihats docs]）（new-platform）
- 将 pywebpush 更新到 1.0.0（[@perosb] - [#7561]）（[notify.html5 docs]）
- 使用正确的值初始化 sun。（[@aequitas] - [#7559]）（[sun docs]）
- 注释掉 RasPi 特定的依赖要求（[@Juggels] - [#7562]）（[sensor.envirophat docs]）
- 更新 netdisco（[@balloob] - [#7563]）
- 支持 lutron serena 窗帘（[@gurumitts] - [#7565]）（[lutron_caseta docs]）（[cover.lutron_caseta docs]）（new-platform）
- zwave 发现逻辑的测试（[@armills] - [#7566]）
- zwave 设置功能的测试（[@armills] - [#7570]）
- Blink 版本号提升（[@fronzbot] - [#7571]）（[blink docs]）（[sensor.blink docs]）
- 修复 influxdb 传感器中的系统性警告（[@bestlibre] - [#7541]）（[sensor.influxdb docs]）
- 修复 Kodi 特定服务注册表并添加描述（[@azogue] - [#7551]）（[media_player.kodi docs]）
- 为 sensor 和 remote 平台新增 Kira 组件（[@stu-gott] - [#7479]）（[kira docs]）（[remote.kira docs]）（[sensor.kira docs]）（new-platform）
- 为 zwave 网络事件添加测试（[@armills] - [#7573]）
- 额外的 Wink 锁功能（[@w1ll1am23] - [#7445]）
- Websocket_api：避免并行 drain（[@balloob] - [#7576]）（[websocket_api docs]）
- 移除更多测试依赖（[@balloob] - [#7574]）
- camera.zoneminder：处理旧版本的 zoneminder（[@mnoorenberghe] - [#7589]）（[camera.zoneminder docs]）
- 在 test_docker 中向 tox 传递额外参数（[@frog32] - [#7591]）
- 修复 websocket api 达到队列（[@balloob] - [#7590]）（[websocket_api docs]）
- SMTP 通知增强：完整的 HTML 邮件和邮件头中的自定义 `product_name`（[@azogue] - [#7533]）（[notify.smtp docs]）
- 修复自动化状态变更时 timer 属性的问题（[@armills] - [#7584]）（[automation.state docs]）
- 添加指定 snmp 协议版本的可能性（[@jhemzal] - [#7564]）（[sensor.snmp docs]）
- 添加 sonos 闹钟更新服务（[@frog32] - [#7521]）（[media_player.sonos docs]）
- 修复单用户的处理（[@mezz64] - [#7587]）（[eight_sleep docs]）
- 文件传感器（[@fabaff] - [#7569]）（[sensor.file docs]）（new-platform）
- 将 miflora 的 monitored_conditions 参数设为可选（[@frog32] - [#7598]）（[sensor.miflora docs]）
- 强制自动化 ID 始终为字符串（[@balloob] - [#7612]）（[automation docs]）
- 将 Docker 基础镜像更新到 python 3.6（[@pschmitt] - [#7613]）
- 为 camera 代理添加 Content-type: image/jpeg（[@olekenneth] - [#7581]）（[camera docs]）
- 修复拼写错误并更新样式以与其他平台保持一致（[@fabaff] - [#7621]）（[image_processing.opencv docs]）
- 升级 pyvera - 修复亮度值中包含 % 的问题。（[@pavoni] - [#7622]）（[vera docs]）
- 为 light.turn_on 添加 kelvin/brightness_pct 替代方案（[@amelchio] - [#7596]）（[light.lifx docs]）（[light docs]）
- 添加禁用 tradfri 分组的功能（[@cnrd] - [#7593]）（[tradfri docs]）（[light.tradfri docs]）
- 更新文档字符串和注释（[@fabaff] - [#7626]）（[image_processing.openalpr_cloud docs]）（[image_processing.openalpr_local docs]）
- 将 Sphinx 升级到 1.6.1（[@fabaff] - [#7624]）
- 更新文档字符串（[@fabaff] - [#7630]）（[image_processing docs]）（[image_processing.dlib_face_detect docs]）（[image_processing.dlib_face_identify docs]）（[image_processing.microsoft_face_detect docs]）（[image_processing.microsoft_face_identify docs]）（[image_processing.opencv docs]）
- 调用 Kodi API 方法的 Kodi 特定服务（[@azogue] - [#7603]）（[media_player.kodi docs]）
- 将 limitlessled 依赖更新到 v1.0.8（[@corneyl] - [#7629]）
- Osram lightify 移除错误的赋值（[@commento] - [#7615]）（[light.osramlightify docs]）
- 更新依赖（[@danielperna84] - [#7638]）（[homematic docs]）
- 七段数码管 OCR 图像处理（[@fabaff] - [#7632]）（[image_processing.seven_segments docs]）（[image_processing docs]）（new-platform）
- 当实例泄漏时中止测试（[@balloob] - [#7623]）
- 即使以 kelvin 传入也将 color_temp 强制转换为 int（[@amelchio] - [#7640]）（[light docs]）
- 修复未指定自动化时自动化设置失败的问题（[@balloob] - [#7647]）（[automation docs]）

[#6844]: https://github.com/home-assistant/home-assistant/pull/6844
[#7062]: https://github.com/home-assistant/home-assistant/pull/7062
[#7099]: https://github.com/home-assistant/home-assistant/pull/7099
[#7158]: https://github.com/home-assistant/home-assistant/pull/7158
[#7295]: https://github.com/home-assistant/home-assistant/pull/7295
[#7381]: https://github.com/home-assistant/home-assistant/pull/7381
[#7392]: https://github.com/home-assistant/home-assistant/pull/7392
[#7415]: https://github.com/home-assistant/home-assistant/pull/7415
[#7438]: https://github.com/home-assistant/home-assistant/pull/7438
[#7445]: https://github.com/home-assistant/home-assistant/pull/7445
[#7447]: https://github.com/home-assistant/home-assistant/pull/7447
[#7449]: https://github.com/home-assistant/home-assistant/pull/7449
[#7451]: https://github.com/home-assistant/home-assistant/pull/7451
[#7452]: https://github.com/home-assistant/home-assistant/pull/7452
[#7454]: https://github.com/home-assistant/home-assistant/pull/7454
[#7456]: https://github.com/home-assistant/home-assistant/pull/7456
[#7468]: https://github.com/home-assistant/home-assistant/pull/7468
[#7469]: https://github.com/home-assistant/home-assistant/pull/7469
[#7471]: https://github.com/home-assistant/home-assistant/pull/7471
[#7472]: https://github.com/home-assistant/home-assistant/pull/7472
[#7474]: https://github.com/home-assistant/home-assistant/pull/7474
[#7476]: https://github.com/home-assistant/home-assistant/pull/7476
[#7479]: https://github.com/home-assistant/home-assistant/pull/7479
[#7485]: https://github.com/home-assistant/home-assistant/pull/7485
[#7488]: https://github.com/home-assistant/home-assistant/pull/7488
[#7490]: https://github.com/home-assistant/home-assistant/pull/7490
[#7491]: https://github.com/home-assistant/home-assistant/pull/7491
[#7492]: https://github.com/home-assistant/home-assistant/pull/7492
[#7494]: https://github.com/home-assistant/home-assistant/pull/7494
[#7495]: https://github.com/home-assistant/home-assistant/pull/7495
[#7497]: https://github.com/home-assistant/home-assistant/pull/7497
[#7499]: https://github.com/home-assistant/home-assistant/pull/7499
[#7502]: https://github.com/home-assistant/home-assistant/pull/7502
[#7503]: https://github.com/home-assistant/home-assistant/pull/7503
[#7505]: https://github.com/home-assistant/home-assistant/pull/7505
[#7506]: https://github.com/home-assistant/home-assistant/pull/7506
[#7508]: https://github.com/home-assistant/home-assistant/pull/7508
[#7509]: https://github.com/home-assistant/home-assistant/pull/7509
[#7514]: https://github.com/home-assistant/home-assistant/pull/7514
[#7520]: https://github.com/home-assistant/home-assistant/pull/7520
[#7521]: https://github.com/home-assistant/home-assistant/pull/7521
[#7523]: https://github.com/home-assistant/home-assistant/pull/7523
[#7525]: https://github.com/home-assistant/home-assistant/pull/7525
[#7526]: https://github.com/home-assistant/home-assistant/pull/7526
[#7530]: https://github.com/home-assistant/home-assistant/pull/7530
[#7532]: https://github.com/home-assistant/home-assistant/pull/7532
[#7533]: https://github.com/home-assistant/home-assistant/pull/7533
[#7536]: https://github.com/home-assistant/home-assistant/pull/7536
[#7538]: https://github.com/home-assistant/home-assistant/pull/7538
[#7541]: https://github.com/home-assistant/home-assistant/pull/7541
[#7544]: https://github.com/home-assistant/home-assistant/pull/7544
[#7548]: https://github.com/home-assistant/home-assistant/pull/7548
[#7549]: https://github.com/home-assistant/home-assistant/pull/7549
[#7550]: https://github.com/home-assistant/home-assistant/pull/7550
[#7551]: https://github.com/home-assistant/home-assistant/pull/7551
[#7552]: https://github.com/home-assistant/home-assistant/pull/7552
[#7553]: https://github.com/home-assistant/home-assistant/pull/7553
[#7555]: https://github.com/home-assistant/home-assistant/pull/7555
[#7557]: https://github.com/home-assistant/home-assistant/pull/7557
[#7559]: https://github.com/home-assistant/home-assistant/pull/7559
[#7560]: https://github.com/home-assistant/home-assistant/pull/7560
[#7561]: https://github.com/home-assistant/home-assistant/pull/7561
[#7562]: https://github.com/home-assistant/home-assistant/pull/7562
[#7563]: https://github.com/home-assistant/home-assistant/pull/7563
[#7564]: https://github.com/home-assistant/home-assistant/pull/7564
[#7565]: https://github.com/home-assistant/home-assistant/pull/7565
[#7566]: https://github.com/home-assistant/home-assistant/pull/7566
[#7569]: https://github.com/home-assistant/home-assistant/pull/7569
[#7570]: https://github.com/home-assistant/home-assistant/pull/7570
[#7571]: https://github.com/home-assistant/home-assistant/pull/7571
[#7573]: https://github.com/home-assistant/home-assistant/pull/7573
[#7574]: https://github.com/home-assistant/home-assistant/pull/7574
[#7576]: https://github.com/home-assistant/home-assistant/pull/7576
[#7581]: https://github.com/home-assistant/home-assistant/pull/7581
[#7584]: https://github.com/home-assistant/home-assistant/pull/7584
[#7587]: https://github.com/home-assistant/home-assistant/pull/7587
[#7589]: https://github.com/home-assistant/home-assistant/pull/7589
[#7590]: https://github.com/home-assistant/home-assistant/pull/7590
[#7591]: https://github.com/home-assistant/home-assistant/pull/7591
[#7593]: https://github.com/home-assistant/home-assistant/pull/7593
[#7596]: https://github.com/home-assistant/home-assistant/pull/7596
[#7598]: https://github.com/home-assistant/home-assistant/pull/7598
[#7603]: https://github.com/home-assistant/home-assistant/pull/7603
[#7612]: https://github.com/home-assistant/home-assistant/pull/7612
[#7613]: https://github.com/home-assistant/home-assistant/pull/7613
[#7615]: https://github.com/home-assistant/home-assistant/pull/7615
[#7621]: https://github.com/home-assistant/home-assistant/pull/7621
[#7622]: https://github.com/home-assistant/home-assistant/pull/7622
[#7623]: https://github.com/home-assistant/home-assistant/pull/7623
[#7624]: https://github.com/home-assistant/home-assistant/pull/7624
[#7626]: https://github.com/home-assistant/home-assistant/pull/7626
[#7629]: https://github.com/home-assistant/home-assistant/pull/7629
[#7630]: https://github.com/home-assistant/home-assistant/pull/7630
[#7632]: https://github.com/home-assistant/home-assistant/pull/7632
[#7638]: https://github.com/home-assistant/home-assistant/pull/7638
[#7640]: https://github.com/home-assistant/home-assistant/pull/7640
[#7647]: https://github.com/home-assistant/home-assistant/pull/7647
[@JshWright]: https://github.com/JshWright
[@Juggels]: https://github.com/Juggels
[@Kane610]: https://github.com/Kane610
[@MartinHjelmare]: https://github.com/MartinHjelmare
[@abmantis]: https://github.com/abmantis
[@aequitas]: https://github.com/aequitas
[@amelchio]: https://github.com/amelchio
[@andersonshatch]: https://github.com/andersonshatch
[@andrey-git]: https://github.com/andrey-git
[@armills]: https://github.com/armills
[@azogue]: https://github.com/azogue
[@balloob]: https://github.com/balloob
[@basschipper]: https://github.com/basschipper
[@bestlibre]: https://github.com/bestlibre
[@cnrd]: https://github.com/cnrd
[@commento]: https://github.com/commento
[@corneyl]: https://github.com/corneyl
[@cribbstechnologies]: https://github.com/cribbstechnologies
[@danielhiversen]: https://github.com/danielhiversen
[@danielperna84]: https://github.com/danielperna84
[@fabaff]: https://github.com/fabaff
[@finish06]: https://github.com/finish06
[@florincosta]: https://github.com/florincosta
[@frog32]: https://github.com/frog32
[@fronzbot]: https://github.com/fronzbot
[@gurumitts]: https://github.com/gurumitts
[@imrehg]: https://github.com/imrehg
[@jhemzal]: https://github.com/jhemzal
[@jminardi]: https://github.com/jminardi
[@deftdawg]: https://github.com/deftdawg
[@mezz64]: https://github.com/mezz64
[@mnoorenberghe]: https://github.com/mnoorenberghe
[@nunofgs]: https://github.com/nunofgs
[@olekenneth]: https://github.com/olekenneth
[@pavoni]: https://github.com/pavoni
[@perosb]: https://github.com/perosb
[@pezinek]: https://github.com/pezinek
[@pschmitt]: https://github.com/pschmitt
[@robbiet480]: https://github.com/robbiet480
[@scarface-4711]: https://github.com/scarface-4711
[@stu-gott]: https://github.com/stu-gott
[@tboyce021]: https://github.com/tboyce021
[@tsvi]: https://github.com/tsvi
[@turbokongen]: https://github.com/turbokongen
[@w1ll1am23]: https://github.com/w1ll1am23
[alexa docs]: /integrations/alexa/
[axis docs]: /integrations/axis/
[config.automation docs]: /docs/automation/editor/
[automation.event docs]: /docs/configuration/events/
[automation.state docs]: /docs/configuration/state_object/

[binary_sensor.mystrom docs]: /integrations/mystrom#binary-sensor
[binary_sensor.raspihats docs]: /integrations/raspihats#binary-sensor
[binary_sensor.rpi_pfio docs]: /integrations/rpi_pfio#binary-sensor
[blink docs]: /integrations/blink/
[camera docs]: /integrations/camera
[camera.uvc docs]: /integrations/uvc
[camera.zoneminder docs]: /integrations/zoneminder#camera
[climate.sensibo docs]: /integrations/sensibo
[config docs]: /integrations/config
[configurator docs]: /integrations/configurator/
[cover.lutron_caseta docs]: /integrations/lutron_caseta/
[datadog docs]: /integrations/datadog/
[device_tracker.unifi docs]: /integrations/unifi
[dweet docs]: /integrations/dweet/
[eight_sleep docs]: /integrations/eight_sleep/
[homematic docs]: /integrations/homematic/
[image_processing docs]: /integrations/image_processing
[image_processing.dlib_face_detect docs]: /integrations/dlib_face_detect
[image_processing.dlib_face_identify docs]: /integrations/dlib_face_identify
[image_processing.microsoft_face_detect docs]: /integrations/microsoft_face_detect
[image_processing.microsoft_face_identify docs]: /integrations/microsoft_face_identify
[image_processing.openalpr_cloud docs]: /integrations/openalpr_cloud
[image_processing.openalpr_local docs]: /integrations/openalpr_local
[image_processing.opencv docs]: /integrations/opencv
[image_processing.seven_segments docs]: /integrations/seven_segments
[kira docs]: /integrations/kira/
[light docs]: /integrations/light
[light.blinksticklight docs]: /integrations/blinksticklight
[light.enocean docs]: /integrations/enocean#light
[light.flux_led docs]: /integrations/flux_led
[light.insteon_local docs]: /integrations/insteon/
[light.insteon_plm docs]: /integrations/insteon/
[light.isy994 docs]: /integrations/isy994
[light.lifx docs]: /integrations/lifx
[light.limitlessled docs]: /integrations/limitlessled
[light.mystrom docs]: /integrations/mystrom#light
[light.osramlightify docs]: /integrations/osramlightify
[light.tradfri docs]: /integrations/tradfri
[logbook docs]: /integrations/logbook/
[lutron_caseta docs]: /integrations/lutron_caseta/
[media_player.denonavr docs]: /integrations/denonavr/
[media_player.kodi docs]: /integrations/kodi
[media_player.onkyo docs]: /integrations/onkyo
[media_player.roku docs]: /integrations/roku#media-player
[media_player.sonos docs]: /integrations/sonos
[media_player.spotify docs]: /integrations/spotify
[microsoft_face docs]: /integrations/microsoft_face/
[notify.html5 docs]: /integrations/html5
[notify.sendgrid docs]: /integrations/sendgrid
[notify.smtp docs]: /integrations/smtp
[notify.telegram docs]: /integrations/telegram
[plant docs]: /integrations/plant/
[raspihats docs]: /integrations/raspihats/
[remote.kira docs]: /integrations/kira
[rflink docs]: /integrations/rflink/
[rpi_pfio docs]: /integrations/rpi_pfio/
[sensor.blink docs]: /integrations/blink
[sensor.dweet docs]: /integrations/dweet#sensor
[sensor.envirophat docs]: /integrations/envirophat
[sensor.file docs]: /integrations/file#sensor
[sensor.influxdb docs]: /integrations/influxdb#sensor
[sensor.kira docs]: /integrations/kira
[sensor.miflora docs]: /integrations/miflora
[sensor.modem_callerid docs]: /integrations/modem_callerid
[sensor.nzbget docs]: /integrations/nzbget
[sensor.scrape docs]: /integrations/scrape
[sensor.snmp docs]: /integrations/snmp#sensor
[sensor.wunderground docs]: /integrations/wunderground
[sun docs]: /integrations/sun/
[switch.rpi_pfio docs]: /integrations/rpi_pfio#switch
[telegram_bot docs]: /integrations/telegram_bot/
[telegram_bot.polling docs]: /integrations/telegram_polling
[telegram_bot.services.yaml docs]: /integrations/telegram_bot/#notification-services
[telegram_bot.webhooks docs]: /integrations/telegram_webhooks
[tradfri docs]: /integrations/tradfri/
[vera docs]: /integrations/vera/
[websocket_api docs]: /integrations/websocket_api/
[zwave docs]: /integrations/zwave/
[zwave.api docs]: /integrations/zwave/

[forum]: https://community.home-assistant.io/
[issue]: https://github.com/home-assistant/home-assistant/issues
[#7673]: https://github.com/home-assistant/home-assistant/pull/7673
[#7683]: https://github.com/home-assistant/home-assistant/pull/7683
[#7689]: https://github.com/home-assistant/home-assistant/pull/7689
[#7714]: https://github.com/home-assistant/home-assistant/pull/7714
[@cgtobi]: https://github.com/cgtobi
[@tobygray]: https://github.com/tobygray
[device_tracker.ubus docs]: /integrations/ubus
[hassio docs]: /integrations/hassio/
[media_player.volumio docs]: /integrations/volumio
[telegram_bot docs]: /integrations/telegram_bot/
[discord]: https://discord.gg/home-assistant
