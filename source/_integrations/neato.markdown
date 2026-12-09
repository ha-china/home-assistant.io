---
description: 将您的 Neato 集成到 Home Assistant 中的说明。
ha_release: 0.33
ha_domain: neato
---

**Neato** {% term integration %} 集成允许您控制 [Neato Botvac Connected 机器人][botvac-connected]。

{% important %}

Vorwerk 正在逐步淘汰 Neato 云服务。2025 年 10 月 6 日，他们[宣布](https://support.neatorobotics.com/support/solutions/articles/204000073686)该云平台已无法以可靠且面向未来的方式继续维护。

由于 Neato Developer Network 已不再可用，您无法再将此集成作为新安装进行设置。现有设置可能会继续工作，直到云服务完全关闭。

{% endimportant %}

Home Assistant 中支持以下平台类型：

- **摄像头（Camera）** - 允许您查看最新的清扫地图。
- **传感器（Sensor）** - 允许您查看电池电量。
- **开关（Switch）** - 允许您启用或禁用清扫计划。
- [**按钮（Button）**](#button) - 允许您关闭应用中可见的提醒。
- [**吸尘器（Vacuum）**](#vacuum)

## 前提条件

以前，您需要访问 Neato Developer Network 创建新应用并获取凭据。由于 Neato Developer Network 已不再可用，因此无法再创建新凭据。以下步骤仅供已拥有现有凭据的用户参考。

{% important %}

您需要输入名称、描述和重定向 URI：

- **名称（Name）**：可以是您喜欢的任何名称，例如 "Home Assistant"。
- **描述（Description）**：可以是您喜欢的任何描述，例如 "Home Assistant integration for Neato"
- **重定向 URI（Redirect URI）**：`https://my.home-assistant.io/redirect/oauth`
- **服务条款 URL（Terms Of Service URL）**：留空
- **隐私政策 URL（Privacy Policy URL）**：留空

您必须选择全部三个作用域（`public_profile`、`control_robots` 和 `maps`）。
{% endimportant %}

{% details "I have manually disabled My Home Assistant" %}

如果您的安装中没有 [My Home Assistant](/home-assistant/integrations/my)，
您可以使用 `<HOME_ASSISTANT_URL>/auth/external/callback` 作为重定向 URI。

`<HOME_ASSISTANT_URL>` 必须与配置/身份验证过程中使用的地址相同。

内部示例：`https://192.168.0.2:8123/auth/external/callback`、`https://homeassistant.local:8123/auth/external/callback`。"

您的实例必须可以通过 HTTPS 访问。但是，您的实例无需暴露到互联网上。

{% enddetails %}

{% include integrations/config_flow.md %}

集成配置将要求输入上面创建的 *Client ID* 和 *Client Secret*。详情请参阅[应用凭据（Application Credentials）](/home-assistant/integrations/application_credentials)。

{% note %}
更新到固件 4.0（增加了清扫地图）后，还支持显示 Botvac D3 Connected 和 Botvac D5 Connected 机器人的地图。有关如何更新的更多信息，请参见[这里](https://support.neatorobotics.com/hc/en-us/articles/115004320694-Software-Update-4-0-for-Neato-Botvac-Connected-D3-D5-)。
{% endnote %}

## 按钮

每个 `neato` 吸尘器都有一个_关闭提醒_按钮。这允许您关闭应用中可见的提醒（例如尘盒已满），并防止吸尘器开始清扫。

## 吸尘器

`neato` 吸尘器平台允许您控制 [Neato Botvac Connected][botvac-connected]。
状态中包含有关机器人上次清扫会话的属性。

{% include integrations/actions.md %}

[botvac-connected]: https://neatorobotics.com/products

## 故障排除

### 我的机器人不可用

尝试重启吸尘器并等待大约 5 分钟，看看它是否不再不可用。如果问题仍然存在，请检查 Neato 应用，确保您的机器人已连接并正常工作。如果没有，请按照应用中的步骤重置您的机器人，并为其设置与之前相同的名称，然后重启 Home Assistant。

### Home Assistant 未检测到我的机器人

请检查您的日志中是否有任何警告。如果有关于您的机器人离线的消息，请检查它是否已连接到互联网并可在应用中访问。如果有关于错误响应的消息，请尝试通过您的应用重置该机器人。

### 有关于错误响应的警告，但一切工作正常

您的配置中是否有失效的机器人？尝试[查看您的账户](https://neatorobotics.com)并删除任何失效的机器人。如果这些警告是关于正在使用的机器人，请报告问题以帮助我们解决此问题。

### 服务器自身出现故障

如果您在尝试设置 Neato 后看到此消息，请检查设置是否仍然成功。如果没有，请重试，并确保只启动一次该过程。如果页面已自行打开，请不要点击"打开外部页面"按钮。请耐心等待设置完成。
