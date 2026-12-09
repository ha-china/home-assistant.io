---
description: 在 Home Assistant 中集成 laundrify 的说明。
ha_release: 2022.6
ha_domain: laundrify
---

使用 [laundrify](https://laundrify.de/) WiFi 智能插座在 Home Assistant 中监控您的洗衣机或烘干机的状态。

该集成目前支持以下平台/实体（entity）：

- 二进制传感器
  - 洗涤周期（_运行中_/_未运行_）
- 传感器
  - 功率（最新测量值，单位为_瓦特_）
  - 能耗（总消耗量，单位为_千瓦时_）

## 生成授权码（Auth Code）

*需要 laundrify App v1.12.0 才能激活 Home Assistant 集成。*

该集成需要授权码（Auth Code）才能完成账户关联。打开 laundrify App，点击 `Home Assistant -> Integration aktivieren` 以生成您的授权码。

<p class='img'>
  <img src='/home-assistant/images/integrations/laundrify/generate-code.png' alt='Screenshot: generate an Auth Code in the laundrify App'>
</p>

您的授权码将在激活后 60 分钟内过期。请确保及时配置您的集成。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Code:
  description: "可在 laundrify App 中获取的授权码（Auth Code）（见上文），例如 `123-456`。"
{% endconfiguration_basic %}
