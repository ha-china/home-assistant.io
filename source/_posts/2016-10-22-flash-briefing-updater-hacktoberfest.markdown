---
title: "0.31：为您播报新闻、一些严肃的事情、惊悚的黑客玩法以及一项破坏性的 Z-Wave 变更"
description: "支持 Alexa Flash Briefing API、持久通知中的 Markdown、全新的 updater 组件、Hacktoberfest 以及破坏性的 Z-Wave 变更。"
date: 2016-10-22 13:00:00 -0700
date_formatted: "October 22, 2016"
release_date: 2016-10-23 21:57:00 -0700
author: Robbie Trencheny
author_twitter: robbie
categories:
- Release-Notes
- Core
---

朋友，又见面了，

你好吗？今天过得愉快吗？我们可是很愉快。如果你今天过得不太好，这或许能让你开心起来……

每隔一个周末，我们这里都会变得有点忙碌，直到我们向全世界发布新版本的 Home Assistant，才会长舒一口气。这次也不例外。我们的开发者社区再次为我们打造了一个漂亮的新版本，带来了许多新功能和改进。希望你会喜欢。

不过在开始之前，还有最后一件事要提醒你……[@balloob] 这周有点偷懒，让我（[@robbiet480]）再次挺身而出撰写这篇博文并完成发布。我想我在 [0.27][zero-two-seven-release] 中干得还不算太差吧。你永远不知道我准备了什么惊喜。好了，闲话少说，让我们开始吧……

## 统计数据更新
遗憾的是，这次没有令人惊叹的大数据可以更新，但我们最近确实突破了 7,000 次提交！本次版本共有 45 位贡献者提交代码。希望借助新的 updater 组件，我们能在 0.32 的博文中给大家带来一些真正有价值的数据。

## Hacktoberfest

![Hacktoberfest logo][logo]

十月意味着 Hacktoberfest 的到来，我们的社区确实交出了一些出色的改进和新增内容。截至撰写本文时，[home-assistant 仓库][hacktoberfest-ha-prs] 已合并 194 个、开放 41 个拉取请求（pull request），[home-assistant.github.io 仓库][hacktoberfest-site-prs] 已提交 209 个合并/28 个开放的拉取请求。如果你想参与其中，请查看我们的 [Hacktoberfest][hacktoberfest-blog] 博文或 [Hacktoberfest 网站][hacktoberfest-website]。只要在十月份有 4 个拉取请求被合并，你就能免费获得一件超棒的 T 恤！我们甚至还有一些非开发者只需稍加努力就能轻松完成的任务。不过要抓紧了，只剩 9 天了，而且大部分简单的任务已经被认领完了！

## ⚠️ 大幅改进的 updater 组件（请务必阅读！）⚠️

本次版本包含对我们 [updater] 组件的更新。updater 组件的职责是检查是否有新版本可用，并在有新版本时通知用户。

以前，这个组件会向 [PyPi]（Python 包管理器）检查是否有新更新。这存在几个问题：

 1. 我们无法进行灰度发布
 2. 我们无法向用户展示额外信息（例如更新日志链接或发布日期）
 3. 我们无法就关键安全更新向用户发出警告

为了解决这些问题，我们决定自己托管版本检查服务。既然反正要搭建一些基础设施，我们索性更进一步。这就引出了本次更新中的这一部分（最重要的部分）：

### 你需要知道的事（重要的部分！）

还记得我在上面的标题中提到本次版本有一些严肃的事情吗？嗯，我们还在 updater 组件中添加了一些基础的分析数据收集功能，这些数据会被发送到服务器并存储，以便我们更好地了解我们的用户群体。

每个运行 updater 组件的 Home Assistant 实例都会生成一个[唯一 ID][UUID]（基于 UUIDv4），updater 将使用它来区分不同的实例。这个 UUID 将以 `.uuid` 文件的形式存储在你的配置目录中。

#### 选择退出

有两种退出方式。第一种是使用 updater 的新 `opt_out` 选项。这样 updater 将继续检查更新，但不会与我们共享任何关于你系统的信息。

```yaml
updater:
  reporting: false
```

你也可以通过从 `configuration.yaml` 中移除 `updater:` 来完全禁用 updater 组件，不过**我们不建议你这样做**，因为你会错过任何关键更新。

最后，你还可以通过删除 `.uuid` 文件并重启 Home Assistant 来重置你的唯一标识符。

#### 存储在 Home Assistant 更新服务器上的数据

以下是我的生产环境 Home Assistant 实例在服务器端的样子：

| 名称                  | 描述                                | 示例                            |
|-----------------------|--------------------------------------------|------------------------------------|
| `arch`                | CPU 架构                           | `x86_64`                           |
| `distribution`        | Linux 发行版名称（仅限 Linux）       | `Ubuntu`                           |
| `docker`              | 如果在 Docker 中运行则为 True              | `false`                            |
| `os_name`             | 操作系统名称                      | `Darwin`                           |
| `os_version`          | 操作系统版本                   | `10.12`                            |
| `python_version`      | Python 版本                             | `3.5.2`                            |
| `timezone`            | 时区                                   | `America/Los_Angeles`              |
| `user_agent`          | 用于提交分析数据的用户代理        | `python-requests/2.11.1`           |
| `uuid`                | 唯一标识符                          | `10321ee6094d4a2ebb5ed55c675d5f5e` |
| `version`             | Home Assistant 版本                     | `0.31.0`                           |
| `virtualenv`          | 如果在 virtualenv 中运行则为 True          | `true`                             |

除了上述收集的数据外，服务器还会使用你的 IP 地址进行地理位置 IP 查询，以确定你所在的城市。关于这一点，我们要非常非常明确地说明：__Home Assistant updater 不会：将你的 IP 地址存储在数据库中，也不会提交来自你 `configuration.yaml` 的位置信息。__

<p class='img'>
  <img src='/home-assistant/images/blog/2016-10-flash-briefing-updater-hacktoberfest/map.png' />
  对我的 IP 进行地理查询解析为奥克兰（Oakland），其经纬度指向该城市的地理中心。
</p>

服务器还会向数据添加两个时间戳：你的实例 UUID 首次被发现的原始日期，以及我们最后一次发现你的实例的时间戳。这为我们提供了以下额外数据：

| 名称                  | 描述                                | 示例                            |
|-----------------------|--------------------------------------------|------------------------------------|
| `first_seen_datetime` | 实例 ID 首次提交的时间       | `2016-10-22T19:56:03.542Z`         |
| `geo_city`            | GeoIP 确定的城市                      | `Oakland`                          |
| `geo_country_code`    | GeoIP 确定的国家代码              | `US`                               |
| `geo_country_name`    | GeoIP 确定的国家名称               | `United States`                    |
| `geo_latitude`        | GeoIP 确定的纬度（城市）    | `37.8047`                          |
| `geo_longitude`       | GeoIP 确定的经度（城市）   | `-122.2124`                        |
| `geo_metro_code`      | GeoIP 确定的都会区代码                | `807`                              |
| `geo_region_code`     | GeoIP 确定的区域代码               | `CA`                               |
| `geo_region_name`     | GeoIP 确定的区域名称               | `California`                       |
| `geo_time_zone`       | GeoIP 确定的时区                 | `America/Los_Angeles`              |
| `geo_zip_code`        | GeoIP 确定的邮政编码                  | `94602`                            |
| `last_seen_datetime`  | 实例 ID 最近一次提交的时间 | `2016-10-22T19:56:03.542Z`         |

这些数据受到最高级别的安全保护。更新系统运行在我（[@robbiet480]）拥有的一个受保护的 Amazon Web Services 账户中。我个人拥有 5 年复杂 AWS 部署经验和丰富的安全背景。我已审计了整个系统，并确保采取一切措施保护数据，包括限制访问权限（只有 [@balloob] 和我自己）。虽然这些数据不能直接识别个人身份，但我们完全理解一些用户对提供这些信息的顾虑。请理解，我们收集这些信息只是为了更好地了解我们的用户群体，从而提供比目前可能的更好的长期支持和功能开发。

我们目前没有公开披露任何这些信息的计划。如果将来我们真的这样做，当然会提前通知你。还必须声明的是，我们绝不会出售这些信息，也绝不允许将其用于非 Home Assistant 的目的。

感谢你理解我们为什么要收集这些数据，希望你保持启用此功能，但如果你对此感到不安，我们也完全理解。

_本节于 10 月 24 日更新，以更清楚地说明地理查询仅精确到城市级别。[查看原始版本。][blog-orig]_

现在，回到有趣的部分……

## 晚上好。我是 Ron Burgundy，以下是今晚你身边世界的动态。

Home Assistant 最近冒出了一个疯狂的想法，觉得自己已经无所不能了，还想进一步挑战自己。我真不明白它是怎么想出这个古怪主意的，但它现在认为自己的新爱好应该是从事一份小小的新闻事业。

0.31 增加了对全新的 [Alexa Flash Briefing API](https://developer.amazon.com/alexa-skills-kit/flash-briefing) 的支持，让你在请求 Alexa 播报快讯（flash briefing）时，随时都能从 Home Assistant 获取更新。你问这有什么用？嗯，现在当我早上醒来收听快讯时，Home Assistant 会在末尾为我添加这样一段内容：

> 通勤驾车时间为 35 分钟。有一辆 UberPOOL，费用为 11.52 美元，预计 2 分钟后到达，总计 37 分钟。BART 目前预计需要 29 分钟。你应该乘坐 BART，因为预计快 8 分钟。

现在我知道每天早上如何以最佳方式前往[我真正的工作地点][runway]了（不，Home Assistant _不是_我真正的工作，虽然有时候看起来像是）。显然这不是最好的家庭自动化示例，但我想你明白我的意思。我可以预见这可以用来告诉你家中夜间发生的任何重大事件，或者为你播报超本地化的天气预报。借助音频支持，你甚至可以用自己的新闻源替换所有默认的 Alexa Flash Briefing 来源。Home Assistant 同时支持文本和音频内容，以及在 Alexa 应用中显示数据。我还想指出，与现有的 Skill 集成不同，Flash Briefing API _不_要求 HTTPS（_但如果可能的话，你仍然应该使用 HTTPS_）。欲了解更多信息，请查看新的[文档][flash-briefing-docs]。

<p class='img'>
  <img src='/home-assistant/images/blog/2016-10-flash-briefing-updater-hacktoberfest/stay-classy.jpg'>
  保持风度，圣地亚哥。（这很好笑，因为 balloob 住在圣地亚哥））
</p>

## 重大破坏性 Z-Wave 变更即将到来

[@lukas-hetzenecker] 最近发现了一个相当棘手的 Z-Wave [问题][z-wave-issue]。如果你拥有多个相同型号的 Z-Wave 设备，它们很有可能会尝试使用相同的实体 ID。为了解决这个问题，现在所有 Z-Wave 实体 ID 的末尾都会附加内部 Z-Wave 索引。

对于所有 Z-Wave 用户来说，这意味着你需要更新配置以反映这一变更。我个人有相当多（17 个）Z-Wave 设备，本周经历了这个过程。以下是我必须做的事情：

- 更新自定义设置
- 更新分组
- 更新我的 `zwave.customize` 部分
- 更新使用旧实体 ID 的 Alexa 技能
- 因为我在 Alexa 中使用了 `emulated_hue`，而 `emulated_hue` 使用实体 ID 作为唯一标识符，所以我还必须从 Alexa 中移除所有 Z-Wave 设备并重新添加。

你的待办事项清单可能与我的略有不同，我只是想概述我所采取的步骤，让你了解需要考虑什么。这并不是一个很困难的过程，尤其是在 Sublime Text 中使用全局查找和替换时，但确实花了我大约 20 分钟才完成。

我知道这非常烦人，尤其是因为我们曾在 [0.12][zero-one-two-release] 中说过 Z-Wave ID 希望永远不会再改变，但现在我们不得不食言了。我要再次声明，Z-Wave ID 将来不应该再改变，但显然我们已经看到了结果。总结一下这一节……抱歉，但这是必须发生的。

## 全部变更

- [Updater] 组件（[@infamy]、[@robbiet480]、[@kellerza]）
- 当某个平台配置无效时，继续设置其他平台（[@kellerza]）
- 当平台包含无效配置时，创建[持久通知][pers-notify]（[@kellerza]）
- Logbook：允许[过滤]要显示的域和实体（[@wokar]）
- HTTP：将 `approved_ips` 从字符串验证改为 CIDR 验证（[@mweinelt]）
- 持久通知：允许使用 [markdown][pers-notify]（[@justweb1]）
- Netatmo：添加[发现][netatmo-discovery]支持（[@jabesq]）
- Netatmo Welcome 摄像头：添加[二进制传感器][netatmo-bin]（[@jabesq]）
- 新增对 [HaveIBeenPwned] 的支持（[@joyrider3774]）
- 设备追踪器：`known_devices.yaml` 读写调整与修复（[@kellerza]）
- 修复气候平台显示错误温度单位的问题（[@rcloran]）
- 大量 voluptuous 相关改进（[@fabaff]）
- 确保天气平台的正确署名（[@fabaff]）
- 修复 Docker 中的 Telegram（[@jeanregisser]）
- 支持 YAML 中的递归配置包含（[@lwis]）
- 摄像头：现已支持 [Synology] SS 摄像头（[@jgriff2]）
- 历史记录：允许过滤要显示的域和实体（[@wokar]）
- 媒体播放器 - Squeezebox：现在可以显示艺术家和专辑（[@ih8gates]）
- Alexa：新增 Flash Briefing 技能支持（[@robbiet480]）
- 设备追踪器：添加对 Bbox 调制解调器路由器的支持（[@HydrelioxGithub]）
- 传感器：添加对 Bbox 调制解调器路由器的支持（[@HydrelioxGithub]）
- 输入选择器：添加了选择下一个和上一个选项的服务（[@persandstrom]）
- 传感器：现已支持 [ARWN]（[@sdague]）
- Pushbullet：如果 data 中提供了 url，则推送 URL 备注（[@jabesq]）
- Z-Wave：允许某些设备不被添加到 Home Assistant（[@lukas-hetzenecker]）
- 新增对 [Zoneminder] 的支持（[@Khabi]）
- 天气：允许通过 [WUnderground] 追踪恶劣天气警报（[@tchellomello]）
- 传感器：新增追踪[最小值/最大值/平均值][min]的支持（[@fabaff]）
- 将 EntityComponent 转换为异步（[@pvizeli]、[@balloob]）
- Z-Wave：添加关联服务（[@turbokongen]）
- 前端 - 服务开发工具：持久化状态并调整 UI（[@justweb1]）
- 传感器：新增对[抓取][scrape]网站的支持（[@fabaff]）
- 清理测试（[@capellini]）
- 模板中新增 `fail` 过滤器，在出现 UndefinedError 时抛出异常（[@jaharkes]）
- 新增对 [Emoncms 历史记录][emoncms]的支持（[@joyrider3774]）
- 支持 [Apple Push Notifications Service][APNS]（[@sam-io]）
- 温控器：现已支持 Netatmo（[@gieljnssns]）
- 报警控制面板：现已支持 [Concord232]（[@JasonCarter80]）
- 通知：新增 [Matrix] 支持（[@mweinelt]）
- 设备追踪器 - nmap：允许为 [nmap] 指定多个输入（[@hcooper]）
- 设备追踪器 - snmp：现已支持 SNMPv3（[@T3m3z]）
- 通知：现已支持 Telstra SMS（[@nvella]）
- 摄像头：现已支持 [Verisure]（[@turbokongen]）
- 新增对 [Neato] Connected Robot 的支持（[@jabesq]）
- 媒体播放器：[Yamaha] AVR 的更多选项（[@ehagan]）
- 传感器：支持 [Pilight] 传感器（[@DavidLP]）
- iOS 支持（[@robbiet480]）
- 由 [@mtl010957]、[@molobrakos]、[@flyte]、[@fabaff]、[@phardy]、[@sander76]、[@T3m3z]、[@c-w]、[@balloob]、[@robbiet480]、[@StaticCube]、[@vittoriom]、[@hartmms]、[@kirichkov]、[@mezz64]、[@ishults]、[@Danielhiversen] 和 [@tchellomello] 提供的小功能和错误修复。

### 0.31.1 版本 - 10 月 24 日

 - 识别 YAML 文件中的特殊字符编码错误（[@kellerza]、[@lwis]）
 - iOS 应用组件错误修复（[@robbiet480]）
 - 修复面向用户的错误信息中的拼写问题（[@robbiet480]）
 - YAML 包含将忽略以 . 为前缀的目录/文件（[@lwis]）

## 向后不兼容的变更

 - [HTTP] 组件现在使用不同的 IP 身份验证格式
 - [Proximity] 的配置格式已更改
 - [Arduino] 平台现在已纳入配置检查。请查看文档了解方法。
 - 上述 Z-Wave 实体 ID 的变更

## 如果你需要帮助……
……请随时使用我们的[论坛](https://community.home-assistant.io/)或加入我们的[聊天](https://discord.gg/home-assistant)。发布说明已启用评论功能，但更建议你使用前述沟通渠道。谢谢。

## 下次再见

感谢你阅读以上所有内容，尤其是本周的博文相当长。我们应该会在 11 月 5 日左右带着一篇宣布 0.32 到来的新博文回来。

-- Robbie

[@balloob]: https://github.com/balloob
[@capellini]: https://github.com/capellini
[@c-w]: https://github.com/c-w
[@Danielhiversen]: https://github.com/Danielhiversen
[@DavidLP]: https://github.com/DavidLP
[@ehagan]: https://github.com/ehagan
[@fabaff]: https://github.com/fabaff
[@flyte]: https://github.com/flyte
[@gieljnssns]: https://github.com/gieljnssns
[@hartmms]: https://github.com/hartmms
[@hcooper]: https://github.com/hcooper
[@HydrelioxGithub]: https://github.com/HydrelioxGithub
[@ih8gates]: https://github.com/ih8gates
[@infamy]: https://github.com/infamy
[@ishults]: https://github.com/ishults
[@jabesq]: https://github.com/jabesq
[@jaharkes]: https://github.com/jaharkes
[@JasonCarter80]: https://github.com/JasonCarter80
[@jeanregisser]: https://github.com/jeanregisser
[@jgriff2]: https://github.com/jgriff2
[@joyrider3774]: https://github.com/joyrider3774
[@justweb1]: https://github.com/justweb1
[@kellerza]: https://github.com/kellerza
[@Khabi]: https://github.com/Khabi
[@kirichkov]: https://github.com/kirichkov
[@lukas-hetzenecker]: https://github.com/lukas-hetzenecker
[@lwis]: https://github.com/lwis
[@mezz64]: https://github.com/mezz64
[@molobrakos]: https://github.com/molobrakos
[@mtl010957]: https://github.com/mtl010957
[@mweinelt]: https://github.com/mweinelt
[@Nixon506E]: https://github.com/Nixon506E
[@nvella]: https://github.com/nvella
[@persandstrom]: https://github.com/persandstrom
[@phardy]: https://github.com/phardy
[@pvizeli]: https://github.com/pvizeli
[@rcloran]: https://github.com/rcloran
[@robbiet480]: https://github.com/robbiet480
[@sam-io]: https://github.com/sam-io
[@sander76]: https://github.com/sander76
[@sdague]: https://github.com/sdague
[@StaticCube]: https://github.com/StaticCube
[@T3m3z]: https://github.com/T3m3z
[@tchellomello]: https://github.com/tchellomello
[@turbokongen]: https://github.com/turbokongen
[@vittoriom]: https://github.com/vittoriom
[@wokar]: https://github.com/wokar

[Arduino]: /integrations/arduino/
[APNS]: /integrations/apns
[ARWN]: /integrations/arwn
[Concord232]: /integrations/concord232#alarm-control-panel
[HTTP]: /integrations/http/
[HaveIBeenPwned]: /integrations/haveibeenpwned
[Matrix]: /integrations/matrix/#notifications
[Neato]: /integrations/neato#switch
[Pilight]: /integrations/pilight#sensor
[Proximity]: /integrations/proximity/
[PyPi]: https://pypi.python.org/pypi
[Synology]: /integrations/synology
[UUID]: https://en.wikipedia.org/wiki/Universally_unique_identifier
[Verisure]: /integrations/verisure
[WUnderground]: /integrations/wunderground
[Yamaha]: /integrations/yamaha
[Zoneminder]: /integrations/zoneminder/
[emoncms]: /integrations/emoncms_history/
[filtering]: /integrations/logbook/
[flash-briefing-docs]: /integrations/alexa/
[hacktoberfest-blog]: /blog/2016/10/02/hacktoberfest/
[hacktoberfest-ha-prs]: https://github.com/home-assistant/home-assistant/labels/Hacktoberfest
[hacktoberfest-site-prs]: https://github.com/home-assistant/home-assistant.io/labels/Hacktoberfest
[hacktoberfest-website]: https://hacktoberfest.digitalocean.com/
[logo]: /images/blog/2016-10-hacktoberfest/hacktoberfest.png
[min]: /integrations/min_max
[netatmo-bin]: /integrations/netatmo#binary-sensor
[netatmo-discovery]: /integrations/netatmo/
[nmap]: /integrations/nmap_tracker
[pers-notify]: /integrations/persistent_notification/
[runway]: http://runway.is
[scrape]: /integrations/scrape
[updater]: /integrations/updater/
[z-wave-issue]: https://github.com/home-assistant/home-assistant/pull/3759
[zero-one-two-release]: /blog/2016/01/30/insteon-lifx-twitter-and-zigbee/#backwards-incompatible-changes
[zero-two-seven-release]: /blog/2016/08/28/notifications-hue-fake-unification/
[twitter]: https://twitter.com/home_assistant
[robbie-twitter]: https://twitter.com/robbie
[blog-orig]: https://github.com/home-assistant/home-assistant.io/blob/c937242d154e509d2d84d10c51f654e20556fa21/source/_posts/2016-10-22-flash-briefing-updater-hacktoberfest.markdown
