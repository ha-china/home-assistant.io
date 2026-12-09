---
description: 如何将 Alexa/Amazon Echo 连接到 Home Assistant 的说明。
ha_categories:
  - other_ecosystems
featured: true
ha_release: '0.10'
ha_domain: alexa
---

## 通过 Home Assistant Link 自动设置

借助 [Home Assistant Link](/home-assistant/link/)，您只需简单点击几下即可将 Home Assistant 实例连接到 Amazon Alexa。使用 Home Assistant Link，您无需处理动态 DNS、SSL 证书或在路由器上开放端口。只需通过用户界面登录，即可建立与云端的安全连接。Home Assistant Link 在 30 天免费试用期后需要付费订阅。

对于 Home Assistant Link 用户，可在此处找到相关文档[（英文）](https://www.nabucasa.com/config/amazon_alexa/)。

## 手动设置

有几种方式可以将 Amazon Alexa 与 Home Assistant 配合使用。

- [创建 Alexa 智能家居技能以控制灯光等设备](/home-assistant/integrations/alexa.smart_home/)
  - 支持无需说出技能名称的语音指令，例如“Alexa，关灯。”
  - 支持通过 Alexa 例行程序控制设备。
  - 支持使用 Alexa 移动应用查看和控制设备。
- [创建自定义 Alexa 技能以构建自定义命令](/home-assistant/integrations/alexa.intent/)
- [创建新的 Flash Briefing 源](/home-assistant/integrations/alexa.flash_briefings/)
- 替代方案：使用 [Emulated Hue 集成](/home-assistant/integrations/emulated_hue) 让 Alexa 误以为 Home Assistant 是 Philips Hue 网关。

### 要求

手动设置与 Amazon Alexa 的集成有以下几项要求：

- Amazon 开发者账户。您可以[在此][amazon-dev-console]注册。
- 构建自定义命令和 Flash Briefing 需要您的 Home Assistant 实例能够通过 443 端口上的 HTTPS 从互联网访问。
- 如果您想使用智能家居技能 API，则需要一个 [AWS 账户](https://aws.amazon.com/free/)。您的智能家居技能的一部分将托管在 [AWS Lambda](https://aws.amazon.com/lambda/pricing/) 上。不过，您不必担心费用问题；AWS Lambda 每月最多 100 万次请求和 1GB 出站数据传输量内是免费的。
- 智能家居 API 还要求您的 Home Assistant 实例能够从互联网访问。

[amazon-dev-console]: https://developer.amazon.com
[emulated-hue-integration]: /integrations/emulated_hue/
