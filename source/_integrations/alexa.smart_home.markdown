---
title: "Amazon Alexa 智能家居技能"
description: "有关如何构建智能家居技能以将 Amazon Alexa 与 Home Assistant 连接的说明。"
ha_release: "0.54"
ha_codeowners:
  - '@home-assistant/cloud'
  - '@ochlocracy'
  - '@jbouwh'
ha_domain: alexa
---

Amazon Alexa 提供智能家居 API，可用于实现更丰富的家庭自动化控制，且无需用户说出技能名称，例如：

- _“Alexa，关灯。”_
- _“Alexa，将恒温器设为制冷。”_
- _“Alexa，车库门开着吗？”_

配置起来需要花费相当多的精力。你的 Home Assistant 实例必须可从互联网访问，并且你需要创建 Amazon Developer 账户和 Amazon Web Services (AWS) 账户。更简单的解决方案是使用 [Home Assistant Link](/home-assistant/integrations/cloud/)。

[Emulated Hue 集成][emulated-hue-integration] 提供了一种更简单的替代方案，可使用诸如 _“Alexa，打开厨房灯”_ 这样的语音指令。不过，它有一些限制，因为所有内容看起来都像一个灯泡。

{% note %}

使用 [Home Assistant Link](/home-assistant/link/)，你可以通过几次简单点击将 Home Assistant 实例连接到 Amazon Alexa。使用 Home Assistant Link，你不必处理动态 DNS、SSL 证书或打开路由器端口。只需通过用户界面登录，即可建立与云的安全连接。Home Assistant Link 在 30 天免费试用后需要付费订阅。
<br/>
<br/>
对于 Home Assistant Link 用户，可在[此处](https://www.nabucasa.com/config/amazon_alexa/)找到文档。

{% endnote %}

将 Amazon Alexa 智能家居技能与 Home Assistant 集成的步骤：

- [需求](#requirements)
- [创建 Amazon Alexa 智能家居技能](#create-an-amazon-alexa-smart-home-skill)
- [创建 AWS Lambda 函数](#create-an-aws-lambda-function)
  - [为 Lambda 创建 IAM 角色](#create-an-iam-role-for-lambda)
  - [向 Lambda 函数添加代码](#add-code-to-the-lambda-function)
  - [测试 Lambda 函数](#test-the-lambda-function)
- [配置智能家居服务端点](#configure-the-smart-home-service-endpoint)
- [账户关联](#account-linking)
- [Alexa 智能家居集成配置](#alexa-smart-home-integration-configuration)
- [支持的平台](#supported-platforms)
  - [警报控制面板](#alarm-control-panel)
    - [布防](#arming)
    - [撤防](#disarming)
  - [警报、自动化、组](#alert-automation-group)
  - [二进制传感器](#binary-sensor)
    - [例程](#routines)
  - [按钮、输入按钮](#button-input-button)
    - [例程](#routines-1)
    - [使用 binary\_sensor 的门铃播报](#doorbell-announcement-with-binary_sensor)
    - [使用二进制传感器进行存在检测](#presence-detection-with-binary-sensor)
  - [摄像头](#camera)
    - [WebRTC 实时查看](#webrtc-live-view)
  - [气候](#climate)
    - [设置恒温器温度](#set-thermostat-temperature)
    - [恒温器模式](#thermostat-mode)
  - [遮盖](#cover)
    - [打开/关闭/升起/降下](#opencloseraiselower)
    - [设置遮盖位置](#set-cover-position)
    - [设置遮盖倾斜](#set-cover-tilt)
    - [停止遮盖操作](#stop-the-covers-operation)
    - [车库门](#garage-doors)
  - [事件实体](#event-entities)
    - [门铃事件](#doorbell-events)
  - [风扇](#fan)
    - [风扇速度](#fan-speed)
    - [风扇预设模式](#fan-preset-mode)
    - [风扇方向](#fan-direction)
    - [风扇摆动](#fan-oscillation)
  - [加湿器](#humidifier)
    - [加湿器目标湿度](#humidifier-target-humidity)
    - [加湿器模式](#humidifier-mode)
  - [图像处理](#image-processing)
    - [存在检测通知](#presence-detection-notification)
  - [输入数字和数字](#input-number-and-number)
  - [灯](#light)
    - [亮度](#brightness)
    - [色温](#color-temperature)
    - [颜色](#color)
  - [锁](#lock)
    - [解锁](#unlocking)
  - [媒体播放器](#media-player)
    - [切换频道](#change-channel)
    - [扬声器音量](#speaker-volume)
    - [均衡器模式](#equalizer-mode)
    - [输入源](#inputs)
    - [播放状态](#playback-state)
  - [遥控](#remote)
  - [场景](#scene)
  - [脚本](#script)
  - [传感器](#sensor)
  - [开关、输入布尔值](#switch-input-boolean)
    - [例程](#routines-2)
  - [计时器](#timer)
  - [吸尘器](#vacuum)
  - [阀门](#valve)
    - [打开/关闭](#openclose)
    - [设置阀门位置](#set-valve-position)
    - [停止阀门](#stop-the-valve)
  - [热水器](#water-heater)
    - [设置目标温度](#set-target-temperature)
    - [运行模式](#operation-mode)
- [故障排除](#troubleshooting)
- [调试](#debugging)

## 需求

- Alexa 智能家居 API 要求你的 Home Assistant 实例可通过互联网使用 SSL/TLS 证书在端口 443 上通过 HTTPS 访问。自签名证书将无法使用，但公共受信任证书或由 [Amazon 认可的证书颁发机构](https://ccadb-public.secure.force.com/mozilla/IncludedCACertificateReport) 签名的证书应该可以使用。阅读 [我们的博客](/home-assistant/blog/2015/12/13/setup-encryption-using-lets-encrypt/) 了解更多关于如何为 Home Assistant 设置加密的信息。运行 Home Assistant 时，使用 [Duck DNS](/home-assistant/addons/duckdns/) 加载项是最简单的方法。
- Amazon Developer 账户。在[此处](https://developer.amazon.com)注册。
- 需要 [Amazon Web Services (AWS)](https://aws.amazon.com/free/) 账户来托管 Alexa 智能家居技能的 Lambda 函数。[AWS Lambda](https://aws.amazon.com/lambda/pricing/) 每月最多 100 万次请求和 1GB 出站数据传输可免费使用。

## 创建 Amazon Alexa 智能家居技能

- 登录 [Alexa 开发者控制台][alexa-dev-console]，你可以在登录页面创建免费账户。请注意，此账户*必须*使用你在 Alexa 设备和应用上使用的同一 Amazon 账户创建。
- 如果你还不在 `Alexa Skills` 页面，请转到该页面，然后单击 `Create Skill` 按钮开始此过程。
- 按你的喜好输入 `Skill name`，然后选择技能的 `Default language`。
- 选择 `Smart Home` 和 `Provision your own`，然后单击右上角的 `Create skill` 按钮。

<p class='img'>
  <img src='/home-assistant/images/integrations/alexa/create_a_new_skill.png' alt='Screenshot: Create Smart Home skill'>
</p>

- 在下一个屏幕中，确保在 `Payload version` 中选择了 *v3*，并记下你的 `Skill ID`
- 现在，你已经创建了一个智能家居技能骨架。在下一步中，我们将进行一些“真正的”开发工作。请保持 Alexa 开发者控制台打开，我们稍后需要更改技能配置。

## 创建 AWS Lambda 函数

我们将编写一小段代码，作为 AWS Lambda 函数托管，用于将来自 Alexa 智能家居技能的请求重定向到你的 Home Assistant 实例，然后 Home Assistant 中的 Alexa 集成将处理该请求并发送回响应。随后，Lambda 函数会将响应送回 Alexa 智能家居技能。

好的，我们开始吧。你首先需要登录 [AWS 控制台](https://console.aws.amazon.com/)，如果你还没有 AWS 账户，可以在[此处](https://aws.amazon.com/free/)创建一个新用户，并享受 12 个月免费套餐权益。如果你的账户已经超过前 12 个月，也无需担心费用，因为 AWS 每月为所有用户免费提供最多 100 万次 Lambda 请求、1GB 出站数据以及所有入站数据。有关更多详细信息，请参阅 [Lambda 定价](https://aws.amazon.com/lambda/pricing/)。

### 为 Lambda 创建 IAM 角色

登录 [AWS 控制台](https://console.aws.amazon.com/) 后，你需要做的第一件事是创建一个用于 Lambda 执行的 IAM 角色。AWS 有非常严格的访问控制，因此你必须专门定义并分配所需的权限。

- 单击顶部导航栏中的 `Services`，展开菜单以显示所有 AWS 服务，然后在 `Security, Identity, & Compliance` 部分下单击 `IAM` 以导航到 IAM 控制台。或者你可以使用此[链接](https://console.aws.amazon.com/iam/home)
- 在左侧面板中单击 `Roles`，然后单击 `Create role`，在向导的第一页中选择 `AWS Service` -> `Lambda`，然后单击 `Next: Permissions`
- 选择 `AWSLambdaBasicExecutionRole` 策略，然后单击 `Next: Tags`。（提示：你可以使用搜索框筛选策略）

<p class='img'>
  <img src='/home-assistant/images/integrations/alexa/create_iam_role_attach_permission.png' alt='Screenshot: Attach permission policy to IAM role'>
</p>

- 为你的新角色指定一个名称，例如 `AWSLambdaBasicExecutionRole-SmartHome`，然后单击页面底部的 `Create role` 按钮。现在你应该能在角色列表中找到你的新角色。

### 向 Lambda 函数添加代码

接下来，你需要创建一个 Lambda 函数。

- 单击顶部导航栏中的 `Services`，展开菜单以显示所有 AWS 服务，然后在 `Compute` 部分下单击 `Lambda` 以导航到 Lambda 控制台。或者你可以使用此[链接](https://console.aws.amazon.com/lambda/home)
**重要 - Alexa 技能仅在特定的 AWS 区域受支持。** 你当前的服务器位置将显示在右上角（例如，Ohio）。请根据你的 Amazon 账户的区域设置（而不是你的实际物理位置），从下面的列表中选择一个可用服务器（[参考](https://developer.amazon.com/en-US/docs/alexa/smarthome/develop-smart-home-skills-in-multiple-languages.html#deploy)）。**在其他区域创建的 Alexa Lambda 函数将无法正常工作，并可能阻止账户关联！例如，如果你的区域设置为英语（美国）且你住在加利福尼亚，则必须使用 US East (N.Virginia)，而不是 US West (Oregon)。虽然设置过程会在区域不正确的情况下完成，但技能将无法运行，并且不会有明确的错误消息说明原因。**
  - **US East (N.Virginia)** 区域，用于英语（美国）、英语（加拿大）或葡萄牙语（巴西）技能
  - **EU (Ireland)** 区域，用于英语（英国）、英语（印度）、德语（德国）、西班牙语（西班牙）或法语（法国）技能
  - **US West (Oregon)** 区域，用于日语和英语（澳大利亚）技能。

- 在左侧导航栏中单击 `Functions`，以显示你的 Lambda 函数列表。
- 单击 `Create function`，选择 `Author from scratch`，然后输入 `Function name`。
- 选择 `Python 3.x` 作为 `Runtime`（选择可用的最新 Python 3 版本）。
- 可选：选择 `arm64` 作为 `Architecture`（性能略好）。
- 展开 `Change default execution role` 下拉菜单，并确保选择 *Use an existing role* 作为 `Execution role`，然后从 `Existing role` 列表中选择你刚刚创建的角色。
- 单击 `Create function`，然后你可以配置 Lambda 函数的详细信息。
- 展开 `Function overview`（如果尚未展开），然后单击面板左侧的 `+ Add trigger`，接着从下拉列表中单击 `Alexa Smart Home`，为你的 Lambda 函数添加 Alexa 智能家居触发器。
- 然后系统会提示你输入上一步创建的技能中的 `Skill ID`。（提示：你可能需要切换回 Alexa 开发者控制台来复制 `Skill ID`。）然后单击 `Add`。
- 向下滚动到 `Code source`，然后，如果尚未打开 `lambda_function.py`，请打开它。
- 清除示例代码，并复制以下位置的 Python 脚本：[https://gist.github.com/matt2005/744b5ef548cc13d88d0569eea65f5e5b](https://gist.github.com/matt2005/744b5ef548cc13d88d0569eea65f5e5b)（已修改代码以支持 Alexa 的主动模式，详情见下文）
- 单击 `Deploy` 按钮以发布更新后的代码。
- 导航到 `Configuration` 选项卡，然后选择 `Environment variables`。你需要添加 1 个环境变量，如有需要，还可添加 3 个可选变量。方法是选择 `Edit`，然后添加以下内容：
  - *（必需）* Key = BASE_URL，Value = 你的 Home Assistant 实例的可通过互联网访问的 URL。*不要包含末尾的 `/`*。
  - *（可选）* Key = NOT_VERIFY_SSL，Value = *True*。你可以将其设置为 *True* 以忽略 SSL 问题，例如，如果你没有有效的 SSL 证书或你正在使用自签名证书。
  - *（可选）* Key = DEBUG，Value = *True*。设置此变量以记录调试消息并允许使用 LONG_LIVED_ACCESS_TOKEN
  - *（可选，不推荐）* Key = LONG_LIVED_ACCESS_TOKEN，Value = 你的 Home Assistant 长期访问令牌。为避免使用长期访问令牌，你将在后续步骤中将 Alexa 智能家居技能与你的 Home Assistant 用户账户关联，这意味着你不需要在此处添加它。但是，你从登录流程获得的访问令牌仅有效 30 分钟。你将很难在测试数据中使用该访问令牌测试 Lambda 函数。因此，为了方便起见，你可以从测试数据中移除访问令牌，[生成长期访问令牌][generate-long-lived-access-token] 并放在此处，然后该函数将回退为从环境变量读取令牌。（提示：你未为环境变量启用安全存储，因此保存在此处的令牌并不那么安全。你只应将其用于调试和测试目的。完成调试后，应移除并删除长期访问令牌。）

<p class='img'>
  <img src='/home-assistant/images/integrations/alexa/lambda_function_env_var.png' alt='Screenshot: Environment variables in Lambda function'>
</p>

- 现在单击右下角的 `Save` 按钮。
- 接下来，你需要复制页面顶部显示的 ARN，它是此 Lambda 函数的标识。稍后继续配置 Alexa 智能家居技能时，你将需要此 ARN。

### 测试 Lambda 函数

现在，你已经创建了 Lambda 函数，但在测试它之前，你必须设置 Home Assistant 配置的必要部分。将以下最小配置放入你的 {% term "`configuration.yaml`" %} 文件中。它会将所有受支持的设备和自动化暴露给 Alexa。强烈建议查看[配置部分](#alexa-smart-home-integration-configuration)并设置对暴露哪些设备和实体的控制。

```yaml
alexa:
  smart_home:
```

Home Assistant 重启后，返回 `AWS Lambda Console`，你将进行一些测试。

- 导航到 `Test` 选项卡，然后选择 `Create new event`
- 为你的事件命名，例如 `Discovery`
- 将以下数据输入名为 `Event JSON` 的代码框中：

```json
{
  "directive": {
    "header": {
      "namespace": "Alexa.Discovery",
      "name": "Discover",
      "payloadVersion": "3",
      "messageId": "1bd5d003-31b9-476f-ad03-71d471922820"
    },
    "payload": {
      "scope": {
        "type": "BearerToken"
      }
    }
  }
}
```

- 单击右上角的 `Create`。

此测试事件是一个 `Discovery` 指令，你的 Home Assistant 实例将响应一个 Alexa 可与之交互的设备列表。由于此测试数据在 `payload.scope` 中缺少 `token`，并且你的 Lambda 函数将从环境变量中读取 `LONG_LIVED_ACCESS_TOKEN`。

单击 `Test` 按钮。如果你未设置 `LONG_LIVED_ACCESS_TOKEN`，或者未启用 `DEBUG`，你将获得 `INVALID_AUTHORIZATION_CREDENTIAL` 响应作为执行结果。

你可以登录你的 Home Assistant，并[生成长期访问令牌][generate-long-lived-access-token]。在将长期访问令牌输入环境变量 `LONG_LIVED_ACCESS_TOKEN` 并将 `DEBUG` 环境变量设置为 `True` 后，别忘了在再次 `Test` 之前单击 `Save` 按钮。

这一次，你将在响应中获得设备列表。🎉

## 配置智能家居服务端点
现在删除长期访问令牌（如果需要），复制 Lambda 函数的 ARN，然后返回 [Alexa Developer Console][alexa-dev-console]。你将完成智能家居（Smart Home）技能的配置。

- 返回 [Alexa Developer Console][alexa-dev-console]，如果不在 `Alexa Skills` 页面，请前往该页面。
- 找到你刚创建的技能，点击 `Actions` 列中的 `Edit` 链接。
- 在构建页面左侧导航栏中点击 `SMART HOME`。
- 在 `2. Smart Home service endpoint` 下的 `Default endpoint` 中填入你从 Lambda 函数配置中复制的 `ARN`。

## 账户关联

Alexa 需要将你的 Amazon 账户与你的 Home Assistant 账户关联。这样 Home Assistant 才能确保只有经过身份验证的 Alexa 请求才能访问你家中的设备。要关联账户，你必须确保你的 Home Assistant 可以从互联网访问。

- 返回 [Alexa Developer Console][alexa-dev-console]，如果不在 `Alexa Skills` 页面，请前往该页面。
- 找到你刚创建的技能，点击 `Actions` 列中的 `Edit` 链接。
- 在构建页面左侧导航栏中点击 `ACCOUNT LINKING`
- 不要打开"Allow users to link their account to your skill from within your application or website"开关。这会要求一个重定向 URI（Redirect URI），而这无法工作。
- 输入所有要求的信息。假设你的 Home Assistant 可以通过 `https://[YOUR HOME ASSISTANT URL][:PORT]` 访问，其中 `PORT` 是 TCP 端口。如果端口是 `443`，则可以省略。对于 Alexa 账户关联，默认使用标准端口 443。如有需要，请使用防火墙进行转发：
  - `Authorization URI`：`https://[YOUR HOME ASSISTANT URL][:PORT]/auth/authorize`
  - `Access Token URI`：`https://[YOUR HOME ASSISTANT URL][:PORT]/auth/token`

    虽然可以使用其他端口，但最好使用端口 443，在这种情况下请确保你的防火墙/代理通过端口 443 进行转发。

    有关账户关联的要求，请阅读 [Alexa 开发者文档](https://developer.amazon.com/en-US/docs/alexa/account-linking/requirements-account-linking.html)中的更多内容。

    {% note %}
    不过，尽管 Alexa 文档中有免责声明，[Let's Encrypt](https://letsencrypt.org/) 证书仍然是被接受的。
    {% endnote %}

{% important %}
你必须使用有效/受信任的 SSL 证书，账户关联才能正常工作。
自签名证书无法使用，但你可以使用免费的 Let's Encrypt 证书。
{% endimportant %}

- `Client ID`：
  - 如果你位于美国或巴西，使用 `https://pitangui.amazon.com/`
  - 如果你位于欧洲，使用 `https://layla.amazon.com/`
  - 如果你位于日本和澳大利亚，使用 `https://alexa.amazon.co.jp/`（尚未验证）

    这里的末尾斜杠很重要。

- `Client Secret`：随意输入任何内容，Home Assistant 不会检查此字段
- `Your Authentication Scheme`：确保你选择了 *Credentials in request body*。Home Assistant 不支持 *HTTP Basic*。
- `Scope`：点击 `+ Add scope` 并输入 `smart_home`，Home Assistant 目前尚未使用它，将来当我们允许更细粒度的访问控制时可能会使用。
- 你可以将 `Domain List` 和 `Default Access Token Expiration Time` 留空。

<p class='img'>
  <img src='/home-assistant/images/integrations/alexa/account_linking.png' alt='Screenshot: Account Linking'>
</p>

- 点击右上角的 `Save` 按钮。
- 接下来，你将使用 Alexa 手机应用来关联你的账户。
  - 在 Alexa 应用中，前往 `More` -> `Skills & Games` -> `Your Skills` -> `Dev`
  - 点击你刚创建的智能家居技能。
  - 点击 `Enable to use`。
  - 将打开一个新窗口，引导你进入 Home Assistant 的登录页面。
  - 成功登录后，你将被重定向回 Alexa 应用。
  - Alexa 现在应该会自动开始发现你的设备！这会通过实体设备上的蓝色圆环显示
  - 如果没有，请让 Alexa `Discover Devices`
- 现在，你可以通过 Echo 或 Alexa 应用向 Alexa 发出指令：_"Alexa, turn on bedroom light"_ 🎉

## Alexa Smart Home 集成配置

配置示例：

```yaml
alexa:
  smart_home:
    locale: en-US
    endpoint: https://api.amazonalexa.com/v3/events
    client_id: YOUR_SKILL_CLIENT_ID
    client_secret: YOUR_SKILL_CLIENT_SECRET
    filter:
      include_entities:
        - light.kitchen
        - light.kitchen_left
      include_entity_globs:
        - binary_sensor.*_motion
      include_domains:
        - switch
      exclude_entities:
        - switch.outside
    entity_config:
      light.kitchen:
        name: "Custom Name for Alexa"
        description: "The light in the kitchen"
      switch.stairs:
        display_categories: LIGHT
```

{% configuration %}
alexa:
  description: Alexa 配置
  required: true
  type: map
  keys:
    smart_home:
      description: Alexa Smart Home 配置
      required: true
      type: map
      keys:
        locale:
          description: 你的 Alexa 设备所使用的区域设置。支持的区域设置有 `de-DE`、`en-AU`、`en-CA`、`en-GB`、`en-IN`、`en-US`、`es-ES`、`es-MX`、`es-US`、`fr-CA`、`fr-FR`、`hi-IN`、`it-IT`、`ja-JP`、`nl-NL` 和 `pt-BR`。更多信息请参见 [Alexa Locale](#alexa-locale)。
          required: false
          type: string
          default: en-US
        endpoint:
          description: >-
            要启用主动事件（proactive events），你需要向 Alexa 事件网关发送消息，请将其发送到与你的智能家居技能地理可用区域相匹配的事件端点。以下是端点列表及其覆盖的区域。更多信息请参见 [Proactive Events](#proactive-events)。
             - 北美：`https://api.amazonalexa.com/v3/events`
             - 欧洲：`https://api.eu.amazonalexa.com/v3/events`
             - 远东：`https://api.fe.amazonalexa.com/v3/events`
          required: false
          type: string
        client_id:
          description: 更多信息请参见 [Proactive Events](#proactive-events)。
          required: false
          type: string
        client_secret:
          description: 更多信息请参见 [Proactive Events](#proactive-events)。
          required: false
          type: string
        filter:
          description: 为 Alexa 过滤域和实体。（[配置过滤器](#configure-filter)）
          type: map
          keys:
            include_domains:
              description: 要包含的域列表（例如 `light`）。
              required: false
              type: list
            exclude_domains:
              description: 要排除的域列表（例如 `light`）。
              required: false
              type: list
            include_entity_globs:
              description: 包含所有匹配所列模式的实体（例如 `binary_sensor.*_motion`）。
              required: false
              type: list
            exclude_entity_globs:
              description: 排除所有匹配所列模式的实体（例如 `binary_sensor.*_motion`）。
              required: false
              type: list
            include_entities:
              description: 要包含的实体列表（例如 `light.attic`）。
              required: false
              type: list
            exclude_entities:
              description: 要排除的实体列表（例如 `light.attic`）。
              required: false
              type: list
        entity_config:
          description: 特定实体的配置。所有下级键为对应的实体 ID 或域，例如 `alarm_control_panel.woowoo`。
          required: false
          type: map
          keys:
            '`<ENTITY_ID>`':
              description: 特定实体的附加选项。
              required: false
              type: map
              keys:
                name:
                  description: 在 Amazon Alexa 应用中显示的实体名称。
                  required: false
                  type: string
                description:
                  description: 在 Amazon Alexa 应用中显示的实体描述。
                  required: false
                  type: string
                display_categories:
                  description: >-
                    每个实体在 Alexa 应用中显示的类别和图标。每个类别之间用逗号分隔。第一个类别为主要类别。例如 `MUSIC_SYSTEM,STREAMING_DEVICE,SPEAKER`。可用类别列表请参见 [Alexa Display Categories](#alexa-display-categories)。
                  required: false
                  type: string
{% endconfiguration %}

<!-- omit in toc -->
### Alexa 区域设置

`locale` 应与你的 Amazon Echo 设备所使用的位置和语言相匹配。

支持的区域设置有：

- `de-DE`
- `en-AU`
- `en-CA`
- `en-GB`
- `en-IN`
- `en-US`
- `es-ES`
- `es-MX`
- `es-US`
- `fr-CA`
- `fr-FR`
- `hi-IN`
- `it-IT`
- `ja-JP`
- `nl-NL`
- `pt-BR`

请参见[能力接口和支持的区域设置列表][alexa-supported-locales]。

<!-- omit in toc -->
### 主动事件

`endpoint`、`client_id` 和 `client_secret` 是可选的，只有当你想启用 Alexa 的主动模式（即启用"Send Alexa Events"）时才需要。如果你想启用主动模式，请注意以下几点：

- 根据技能所在区域的不同，端点 URL 也不同。请在 <https://developer.amazon.com/docs/smarthome/send-events.html#endpoints> 查看可用的端点。
- `client_id` 和 `client_secret` 不是通过"Login with Amazon"（在 [Alexa Developer Console][alexa-dev-console] 中：Build > Account Linking）设置的技能所使用的那些，而是来自"Alexa Skill Messaging"（在 Alexa Developer Console 中：Build > Permissions > Alexa Skill Messaging）。要获取它们，你需要启用"Send Alexa Events"权限。
- 如果之前未启用"Send Alexa Events"权限，你需要使用 Alexa 应用取消关联并重新关联该技能，否则 Home Assistant 将显示以下错误："Token invalid and no refresh token available."。此外，每次在 Alexa 中禁用/启用该技能后，你都需要重启 Home Assistant。

<!-- omit in toc -->
### 配置过滤器

默认情况下，不会排除任何实体。要限制哪些实体暴露给 Alexa，你可以使用 `filter` 参数。请记住，只有[受支持的平台](#supported-platforms)才能被添加。

```yaml
# Example filter to include specified domains and exclude specified entities
alexa:
  smart_home:
    filter:
      include_domains:
        - alarm_control_panel
        - light
      include_entity_globs:
        - binary_sensor.*_occupancy
      exclude_entities:
        - light.kitchen_light
```

{% include common-tasks/filters.md %}

如果你在设置集成时遇到问题，请参见[故障排除](#troubleshooting)。

<!-- omit in toc -->
### Alexa 显示类别

配置显示类别可以覆盖每个实体在 Alexa 应用中显示的类别和图标。这使查找和监控设备更加容易。

```yaml
light.kitchen_light:
  display_categories: LIGHT,SWITCH
```

{% note %}
摄像头、车库门和警报控制面板等设备需要特定的显示类别才能提供 Amazon Alexa 的所有可用功能。覆盖默认显示类别将限制 Amazon Alexa 提供的功能。
{% endnote %}

完整列表请参见 [Alexa Display Categories][alexa-display-categories]。

## 受支持的平台

Home Assistant 通过智能家居技能（Smart Home Skill）支持以下与 Alexa 配合使用的集成。对于 Home Assistant Link 用户，文档可以在[这里](https://www.nabucasa.com/config/amazon_alexa/)找到。

以下段落介绍了当前受支持平台的功能。

### 警报控制面板

布防和撤防警报控制面板实体。向 Alexa 询问警报控制面板实体的状态。

- _"Alexa, arm my home in away mode."_
- _"Alexa, arm my home."_
- _"Alexa, disarm my home."_
- _"Alexa, is my home armed?"_

#### 布防

在布防之前，警报控制面板的状态必须处于 `disarmed` 状态。Alexa 不支持在不先撤防的情况下从已布防状态切换，例如从 `armed_home` 切换到 `armed_night`。

警报控制面板状态 `armed_custom_bypass` 不受 Alexa 支持，会被视为 `armed_home`。

{% note %}
Alexa 不支持使用语音 PIN 布防。因此，如果警报控制面板布防需要 `code`，或者 `code_arm_required` 属性为 `true`，则该实体在发现过程中不会被暴露。
即使平台不支持或不要求，警报控制面板也可能默认将 `code_arm_required` 属性设为 `true`。要在发现过程中暴露警报控制面板，请在 YAML 中将 `code_arm_required` 设置为 `false`。具体步骤请参见[手动自定义](/home-assistant/integrations/homeassistant/#manual-customization)。
{% endnote %}

#### 撤防

用户必须在 Alexa 应用中选择启用语音撤防功能。Alexa 在撤防时会要求一个 4 位语音个人识别码（PIN）。在 Alexa 应用中配置一个 4 位 PIN，或使用为警报控制面板配置的现有 4 位 PIN 码。

<p class='img'>
<a href='/home-assistant/images/integrations/alexa/alexa_app_security_system_pin.png' target='_blank'>
  <img height='460' src='/home-assistant/images/integrations/alexa/alexa_app_security_system_pin.png' alt='Screenshot: Alexa App Security System PIN'/></a>
</p>

要使用为警报控制面板配置的现有代码，`code` 必须是 4 位数字，且 `code_format` 属性必须为 `number`。发现之后，Alexa 应用将提供使用现有 `code` 的选项，或创建一个额外的 4 位 PIN 供 Alexa 使用。

Home Assistant 绝不会将现有代码传送给 Alexa。在撤防期间，Alexa 会要求输入 PIN。对 Alexa 说出的 PIN 会被转发给 Home Assistant，并传递给 `alarm_control_panel.alarm_disarm` 动作。如果 `alarm_control_panel.alarm_disarm` 动作因任何原因失败，则假定 PIN 不正确，并向 Alexa 报告 PIN 无效。

### Alert、Automation、Group

像开关一样打开和关闭 Alert、Automation 和 Group 实体。

- _"Alexa, turn on the front door alert."_
- _"Alexa, turn off energy saving automations."_
- _"Alexa, Downstairs to on."_

### 二进制传感器

需要启用[主动事件](#proactive-events)。

支持 [`device_class`](/home-assistant/integrations/binary_sensor/#device-class) 属性为 `door`、`garage_door`、`opening`、`window`、`motion`、`presence` 的二进制传感器。

| `device_class` | Alexa 传感器类型 |
| :------------: | :---------------: |
|     `door`     |      Contact      |
| `garage_door`  |      Contact      |
|   `opening`    |      Contact      |
|    `window`    |      Contact      |
|    `motion`    |      Motion       |
|   `presence`   |      Motion       |

向 Alexa 询问接触传感器的状态。

- _"Alexa, is the bedroom window open?"_

#### 例程

需要启用[主动事件](#proactive-events)。

以接触传感器或运动传感器形式暴露的二进制传感器可以触发 Alexa 例程（Routines）。

使用[实体自定义工具](/home-assistant/docs/configuration/customizing-entities/#changing-the-attributes-of-an-entity)覆盖 `device_class` 属性，以将 `binary_sensor` 暴露给 Alexa。

### Button、Input Button
可以通过按钮名称或_"打开"_语音指令激活按钮和输入按钮。它们将在 Alexa 应用中显示为场景。

- _"Alexa, Ring Phone."_
- _"Alexa, turn on Ring Phone."_

#### 例程

需要启用[主动事件](#proactive-events)。

当按钮和输入按钮被按下时，可以触发 Alexa 例程。

为了实现此功能，按钮将显示为具有"存在检测"（presence detection）功能。这正是实现此功能的原因，因为 Alexa 不支持按钮类型的设备。要在按下按钮时触发例程，请在"当……时"菜单中选择该按钮，然后选择"Person"功能。

<p class='img'>
<a href='/home-assistant/images/integrations/alexa/alexa_app_button_trigger.png' target='_blank'>
  <img height='460' src='/home-assistant/images/integrations/alexa/alexa_app_button_trigger.png' alt='Screenshot: Alexa App Button Routine Trigger'/></a>
</p>

#### 使用 binary_sensor 进行门铃播报

需要启用[主动事件](#proactive-events)。

请注意，Home Assistant 可以通过带有 `device_class` 为 `doorbell` 的 `event` 实体原生支持门铃。

在 [`entity_config`](#entity_config) 中为 `binary_sensor` 配置 `display_category` 为 `DOORBELL`，即可在 Alexa 应用中使用门铃通知设置。请注意，Home Assistant 可以通过 `event` 实体原生支持此功能。

```yaml
alexa:
  smart_home:
    entity_config:
      binary_sensor.alexa_doorbell:
        name: "Front Door"
        description: "Doorbell Binary Sensor"
        display_categories: DOORBELL
```

当 `binary_sensor` 的状态从 `off` 变为 `on` 时，Alexa 将在所有 Echo 设备上播报_"[实体名称]有人"_。

另请参阅[事件实体](#event-entities)。

#### 使用二进制传感器进行存在检测

需要启用[主动事件](#proactive-events)。

配置一个 `device_class` 属性为 `motion` 或 `presence` 的 `binary_sensor`，并在 [`entity_config`](#entity_config) 中将 `display_category` 配置为 `CAMERA`，即可在 Alexa 应用中使用检测到人员的通知设置。

```yaml
alexa:
  smart_home:
    entity_config:
      binary_sensor.driveway_presence:
        name: "Driveway"
        description: "Driveway Presence Sensor"
        display_categories: CAMERA
```

Alexa 将在所有 Echo 设备上播报_"[实体名称]检测到人员"_。

{% important %}
每台 Echo 设备都需要启用通信和播报设置，并关闭勿扰模式功能。
{% endimportant %}

 <p class='img'>
   <a href='/home-assistant/images/integrations/alexa/alexa_app_person_detection.png' target='_blank'>
   <img height='460' src='/home-assistant/images/integrations/alexa/alexa_app_person_detection.png' alt='Screenshot: Alexa App Person Detection Notification'/></a>
 </p>

[图像处理](#image-processing)实体也支持此通知。

### 摄像头

在 Amazon Echo 设备上查看摄像头视频流。

- _"Alexa, show the front door camera."_

将摄像头视频流传输到 Amazon Echo 设备需要 [`stream`](/home-assistant/integrations/stream/) 集成。

Amazon Echo 设备将从 Home Assistant 请求摄像头视频流。Home Assistant 的 URL 必须可从 Amazon Echo 设备所连接的网络访问，并且必须支持端口 443 上的 HTTPS，并使用由 [Amazon 认可的证书颁发机构](https://ccadb-public.secure.force.com/mozilla/IncludedCACertificateReport)签名的证书。这些要求可以通过 Home Assistant Link 或 LetsEncrypt/DuckDNS 来满足。

为与 Echo 设备配合使用的摄像头启用预加载视频流选项，以减少响应时间，并防止在 6 秒限制之前超时。

#### WebRTC 实时画面

Echo Show 设备还可以使用 WebRTC 显示摄像头的实时画面。这适用于直接支持 WebRTC 或通过 [go2rtc](/home-assistant/integrations/go2rtc/) 集成支持 WebRTC 的摄像头。如果你的设置同时满足上述视频流的要求，该视频流也将继续工作。

- Echo Show 仅支持 IPv4 地址。如果你的摄像头视频流仅在 IPv6 地址或本地网络名称（以 `.local` 结尾）上可用，实时画面将无法工作。
- 视频不会直接通过你的本地网络传输。相反，Echo Show 会通过你的公共互联网地址或中继服务器（TURN 服务器）进行连接。如果你使用 Home Assistant Link，则会为你设置中继服务器。如果不使用 Home Assistant Link，在默认设置下，你的公共互联网地址可能也能正常工作。如果实时画面无法启动，请通过 [WebRTC](/home-assistant/integrations/web_rtc/) 集成添加你自己的 TURN 服务器。
- 如果实时画面无法工作，请为 `homeassistant.components.alexa` 启用[调试日志](#debugging)。日志会显示每个实时画面会话、发送到 Echo Show 的网络地址，以及 Home Assistant 响应所需的时间。

{% important %}
Alexa 仅在发现你的设备时检查摄像头是否支持 WebRTC。如果 WebRTC 是后来才可用的，例如因为 go2rtc 在 Alexa 发现你的设备之后才启动，则该摄像头的实时画面将不会显示。要解决此问题，只需说_"Alexa, discover devices"_，让 Alexa 获取此更改。
{% endimportant %}

### 空调（Climate）

支持单设定点、双设定点和三设定点恒温器。恒温器的温度值还将作为单独的[温度传感器](#sensor)公开。

#### 设置恒温器温度

- _"Alexa, set thermostat to 20."_
- _"Alexa, set the AC to 75."_
- _"Alexa, make it warmer in here."_
- _"Alexa, make it cooler in here."_

#### 恒温器模式

- _"Alexa, set living room thermostat to automatic."_

- `DRY` 在 Alexa 应用中显示为 `DEHUMIDIFY`
- `ECO` 在 Home Assistant 中作为 `preset` 处理，不会显示在 Alexa 应用中。
- `FAN_ONLY` 不受 Alexa 语音模型支持，在 Alexa 应用中显示为 `OFF`。

要更改恒温器模式，必须使用确切的语音指令：

- _"Alexa, set [entity name] to [mode utterance]."_

如果空调实体支持开/关，请将_"打开"_和_"关闭"_语音指令与实体名称或模式语音指令配合使用。

- _"Alexa, turn on the [mode utterance]."_
- _"Alexa, turn off the [entity name]."_

Alexa 支持以下用于空调恒温器模式的语音指令值：

| HA 空调模式 | Alexa 模式语音指令        |
| --------------- | ----------------------- |
| `AUTO`          | _"auto"_, _"automatic"_ |
| `COOL`          | _"cool"_, _"cooling"_   |
| `HEAT`          | _"heat"_, _"heating"_   |
| `ECO`           | _"eco"_, _"economical"_ |
| `DRY`           | _"dry"_, _"dehumidify"_ |
| `OFF`           | _"off"_                 |

### 卷帘（Cover）

卷帘应配置相应的 `device_class`。

`device_class` 为 `blind`、`shade`、`curtin` 的卷帘在 Alexa 应用中显示为室内百叶窗（Interior Blind），而 `device_class` 为 `window`、`awning` 或 `shutter` 的卷帘将显示为室外百叶窗（Exterior Blind）。

`device_class` 为 `garage` 的卷帘显示为[车库门](#garage-doors)，并支持语音 PIN 开门功能。

使用[实体自定义工具](/home-assistant/docs/configuration/customizing-entities/#changing-the-attributes-of-an-entity)覆盖 `device_class` 属性，以正确地将 `cover` 公开给 Alexa。

#### 打开/关闭/升起/降下

Home Assistant 为卷帘配置了提供_"升起"_、_"降下"_、_"打开"_、_"关闭"_语音指令的语义。除了这些语义外，_"打开"_/_"关闭"_语音指令也可以使用。

- _"Alexa, open the garage door."_
- _"Alexa, close the curtain."_
- _"Alexa, lower the shades."_
- _"Alexa, raise the roof!"_

语义是根据卷帘支持的功能分配的。如果卷帘支持倾斜功能，则_"打开"_和_"关闭"_语义将分配给倾斜功能，而_"升起"_和_"降下"_语义将分配给位置功能。

如果卷帘不支持倾斜，则所有语义_"升起"_、_"降下"_、_"打开"_、_"关闭"_都将分配给位置功能。

#### 设置卷帘位置

支持设定位置的卷帘可以使用百分比进行控制。

- _"Alexa, set the [entity name] position to thirty percent."_
- _"Alexa, increase [entity name] position by ten percent."_
- _"Alexa, decrease [entity name] position by twenty percent."_

| 区域    | 友好名称同义词            |
| ------- | ------------------------- |
| `en-US` | _"position"_, _"opening"_ |

目前，Alexa 仅支持 `en-US` 区域设置的友好名称同义词。

#### 设置卷帘倾斜

支持倾斜位置的卷帘可以使用百分比进行控制。

- _"Alexa, set the [entity name] tilt to thirty percent."_
- _"Alexa, increase [entity name] tilt by ten percent."_
- _"Alexa, decrease [entity name] tilt by twenty percent."_

| 区域    | 友好名称同义词                     |
| ------- | ---------------------------------- |
| `en-US` | _"tilt"_, _"angle"_, _"direction"_ |

目前，Alexa 仅支持 `en-US` 区域设置的友好名称同义词。

#### 停止卷帘操作

要停止卷帘操作，请说：

- _"Alexa, stop [entity name]."_

如果你的卷帘支持 `STOP` 功能，这将停止卷帘操作。
如果你的卷帘支持 `STOP_TILT` 功能，这将停止卷帘倾斜操作。
如果两个功能都已启用，卷帘和卷帘倾斜都将被停止。

#### 车库门

`device_class` 为 `garage` 的卷帘支持 Alexa 应用中的语音 PIN 开门功能。在 Alexa 应用中配置一个 4 位 PIN 码以打开车库门。

<p class='img'>
<a href='/home-assistant/images/integrations/alexa/alexa_app_garage_door_pin.png' target='_blank'>
  <img height='460' src='/home-assistant/images/integrations/alexa/alexa_app_garage_door_pin.png' alt='Screenshot: Alexa App Garage Door Open by voice'/></a>
</p>

### 事件实体

需要启用[主动事件](#proactive-events)。

#### 门铃事件

如果 `event` 实体的 `device_class` 设置为 `doorbell`，Home Assistant `event` 实体可以触发 Alexa 中的门铃播报。
当 `event` 实体收到更新时，Alexa 将在所有 Echo 设备上播报_"[实体名称]有人"_。

{% note %}
每台 Amazon Echo 设备都需要启用通信和播报设置，并关闭勿扰模式功能。
{% endnote %}

<p class='img'>
<a href='/home-assistant/images/integrations/alexa/alexa_app_doorbell_announcement.png' target='_blank'>
  <img height='460' src='/home-assistant/images/integrations/alexa/alexa_app_doorbell_announcement.png' alt='Screenshot: Alexa App Doorbell Notification'/></a>
</p>

### 风扇

控制风扇速度、方向和摆动。

#### 风扇速度

风扇设备必须支持基于百分比的转速，并带有 `percentage` 属性。

- _"Alexa, set the fan speed to three."_
- _"Alexa, set the fan speed to fifty percent."_
- _"Alexa, set the fan power level to fifty percent."_
- _"Alexa, turn up the speed on the tower fan."_
- _"Alexa, set the air speed on the tower fan to maximum."_

#### 风扇预设模式

风扇设备必须支持 `preset_mode` 属性。

- _"Alexa, set the fan preset to eco."_
- _"Alexa, set the fan preset to smart."_
- _"Alexa, set the fan preset to auto."_

目前，Alexa 仅支持 `en-US` 区域设置的预设模式。

#### 风扇方向

风扇设备必须支持 `direction` 属性。

- _"Alexa, set the fan direction to forward."_
- _"Alexa, set the fan direction to reverse."_

#### 风扇摆动

风扇设备必须支持 `oscillating` 属性。

- _"Alexa, is oscillate on for the tower fan?"_
- _"Alexa, turn on swivel for the tower fan."_
- _"Alexa, turn on oscillation mode for the table fan."_

| 区域    | 友好名称同义词                                                           |
| ------- | ------------------------------------------------------------------------ |
| `en-US` | _"oscillate"_, _"swivel"_, _"oscillation"_, _"spin"_, _"back and forth"_ |

目前，Alexa 仅支持 `en-US` 区域设置的友好名称同义词。

### 加湿器

控制电源、目标湿度和模式。

#### 加湿器目标湿度

- _"Alexa, set the [entity name] humidity to fifty percent."_

#### 加湿器模式

加湿器设备必须支持 `mode` 属性。

- _"Alexa, set the [entity name] mode to eco."_

### 图像处理

需要启用[主动事件](#proactive-events)。

#### 存在检测通知

所有 `image_processing` 实体都支持 Alexa 应用中的检测到人员通知设置。任何状态变化都会触发通知。

Alexa 将在所有 Echo 设备上播报_"[实体名称]检测到人员"_。

 <p class='img'>
   <a href='/home-assistant/images/integrations/alexa/alexa_app_person_detection.png' target='_blank'>
   <img height='460' src='/home-assistant/images/integrations/alexa/alexa_app_person_detection.png' alt='Screenshot: Alexa App Person Detection Notification'/></a>
 </p>

{% note %}
显示类别将默认为 `CAMERA`，以启用 Alexa 应用中的检测到人员通知设置。每台 Echo 设备都需要启用通信和播报设置，并关闭勿扰模式功能。
{% endnote %}

### 输入数字和数字

使用 Alexa 控制 `input_number` 或 `number` 实体。为 Alexa 配置该实体的 `min`、`max`、`step` 和 `unit_of_measurement` 属性。

- _"Alexa, set [entity name] to forty five [unit of measurement]."_
- _"Alexa, increase the [entity name] by two."_
- _"Alexa, set the [entity name] to maximum."_

下表列出了 `min: -90, max: 90, step: 45, unit_of_measurement: degrees` 的输入数字或数字可用的友好名称同义词。

| 风扇范围  | 友好名称同义词                            |
| --------- | ----------------------------------------- |
| -90       | _"negative ninety"_, _"minimum"_, _"min"_ |
| -45       | _"negative forty five"_                   |
| 0         | _"zero"_                                  |
| 45        | _"forty five"_                            |
| 90        | _"ninety"_, _"maximum"_, _"max"_          |

`unit_of_measurement` 将用于从 [Global Alexa 目录](https://developer.amazon.com/en-US/docs/alexa/device-apis/resources-and-assets.html#global-alexa-catalog)中选择受支持的单位标签。如果没有匹配项，将为其分配一个预设控制器。

支持以下单位：°C、°F、K、m、km、mi、yd、in、kg、g、oz、lb、L、ft³、m³、gal 和 %

### 灯

使用_"打开"_和_"关闭"_语音指令控制灯光，调节亮度、颜色和色温。

- _"Alexa, turn on the bathroom light."_
- _"Alexa, turn off the patio light."_

#### 亮度

支持亮度的灯可以使用 0 到 100 的百分比进行调节。

- _"Alexa, set the bedroom light to fifty percent."_
- _"Alexa, living room lights to one hundred percent."_

_"调暗"_语音指令会将灯的亮度降低 25 个百分点。

- _"Alexa, dim the bathroom light."_

#### 色温

使用以下友好名称调节支持色温的灯：

- _"Alexa, set the dining room softer."_
- _"Alexa, make the living room warmer."_
- _"Alexa, set the dining room cooler."_
- _"Alexa, make the living room light whiter."_
- _"Alexa, make the living room warm white."_
- _"Alexa, set the kitchen to daylight."_

下表列出了支持色温的灯可用的友好名称同义词。

| 色温（开尔文）              | 友好名称同义词                   |
| --------------------------- | -------------------------------- |
| 2200                        | _"warm"_, _"warm white"_         |
| 2700                        | _"incandescent"_, _"soft white"_ |
| 4000                        | _"white"_                        |
| 5500                        | _"daylight"_, _"daylight white"_ |
| 7000                        | _"cool"_, _"cool white"_         |

使用_"更暖"_、_"更柔和"_、_"更冷"_、_"更白"_语音指令以 50 `mired`（约 300-500 开尔文的变化）调节色温。

- _"Alexa, set the dining room softer."_
- _"Alexa, make the living room warmer."_
- _"Alexa, set the dining room cooler."_
- _"Alexa, make the living room light whiter."_

#### 颜色

使用 CSS [基本颜色关键字](https://drafts.csswg.org/css-color-3/#html4)或[扩展颜色关键字](https://drafts.csswg.org/css-color-3/#svg-color)作为友好的颜色名称来设置灯光颜色。

- _"Alexa, set the front porch light to blue."_
- _"Alexa, set the bedroom light to red."_
- _"Alexa, change the kitchen to the color crimson."_

### 锁
- _"Alexa，锁上前门。"_
- _"Alexa，解锁地牢。"_

#### 解锁

要解锁，Alexa 会要求一个 4 位数的语音个人识别码（PIN）。请在 Alexa 应用中配置一个 4 位数的 PIN 才能解锁锁具。

### 媒体播放器

#### 切换频道

- _"Alexa，把客厅电视的频道换到 200。"_
- _"Alexa，把电视的频道换到 PBS。"_
- _"Alexa，客厅电视下一个频道。"_
- _"Alexa，电视频道向上。"_
- _"Alexa，电视频道向下。"_

#### 扬声器音量

- _"Alexa，把扬声器的音量设为 50。"_
- _"Alexa，把音响的音量调低 20。"_
- _"Alexa，调低客厅电视的音量。"_
- _"Alexa，静音扬声器。"_
- _"Alexa，取消扬声器静音。"_
- _"Alexa，调低音响的音量。"_
- _"Alexa，把扬声器的音量调高 20。"_

#### 均衡器模式

支持从预设的 `sound_mode_list` 中更改媒体播放器的 `sound_mode`。

- _"Alexa，把电视的模式设为电影。"_

Alexa 仅支持以下模式：`movie`、`music`、`night`、`sport`、`tv`。

#### 输入源

支持从预设的 `source_list` 中更改媒体播放器的 `source`。

- _"Alexa，把客厅电视的输入源切换到 DVD。"_

Home Assistant 会尝试将 `media_player` 的 `source_list` 转换为 Alexa 有效的 `source` 名称。Alexa 仅支持以下输入源名称：

`AUX 1`, `AUX 2`, `AUX 3`, `AUX 4`, `AUX 5`, `AUX 6`, `AUX 7`, `BLURAY`, `CABLE`, `CD`, `COAX 1`, `COAX 2`, `COMPOSITE 1`, `DVD`, `GAME`, `HD RADIO`, `HDMI 1`, `HDMI 2`, `HDMI 3`, `HDMI 4`, `HDMI 5`, `HDMI 6`, `HDMI 7`, `HDMI 8`, `HDMI 9`, `HDMI 10`, `HDMI ARC`, `INPUT 1`, `INPUT 2`, `INPUT 3`, `INPUT 4`, `INPUT 5`, `INPUT 6`, `INPUT 7`, `INPUT 8`, `INPUT 9`, `INPUT 10`, `IPOD`, `LINE 1`, `LINE 2`, `LINE 3`, `LINE 4`, `LINE 5`, `LINE 6`, `LINE 7`, `MEDIA PLAYER`, `OPTICAL 1`, `OPTICAL 2`, `PHONO`, `PLAYSTATION`, `PLAYSTATION 3`, `PLAYSTATION 4`, `SATELLITE`, `SMARTCAST`, `TUNER`, `TV`, `USB DAC`, `VIDEO 1`, `VIDEO 2`, `VIDEO 3`, `XBOX`

#### 播放状态

需要启用[主动事件（Proactive Events）](#proactive-events)。

{% note %}
目前不支持快进（跳过）或快退（返回）的意图。
{% endnote %}

### 遥控器

支持从给定的 `activity_list` 中更改遥控器的 `activity`

- _"Alexa，把电视切换到 PlayStation。"_
- _"Alexa，把电视的输入源切换到 PlayStation。"_

{% note %}
Alexa 不允许以下词语用作活动名称：

`alarm`, `alarms`, `all alarms`, `away mode`, `bass`, `camera`, `date`, `date today`, `day`, `do not disturb`, `drop in`, `music`, `night light`, `notification`, `playing`, `sleep sounds`, `time`, `timer`, `today in music`, `treble`, `volume`, `way f. m.`
{% endnote %}

### 场景

通过场景名称或 _"turn on"_ 语句激活场景。Home Assistant 不支持针对场景的停用或 _"turn off"_。

- _"Alexa，Party Time。"_
- _"Alexa，打开 Party Time。"_

### 脚本

通过脚本名称或 _"turn on"_ 语句运行脚本。使用 _"turn off"_ 语句停止正在运行的脚本。

- _"Alexa，Party Time。"_
- _"Alexa，打开 Party Time。"_
- _"Alexa，关闭 Party Time。"_

### 传感器

需要启用[主动事件（Proactive Events）](#proactive-events)。

仅支持配置温度传感器。

- _"Alexa，厨房的温度是多少？"_
- _"Alexa，楼上的温度是多少？"_

### 开关、输入布尔（Input Boolean）

支持 _"turn on"_ 和 _"turn off"_ 语句。

- _"Alexa，打开吸尘器。"_
- _"Alexa，关闭灯光。"_

#### 例程

需要启用[主动事件（Proactive Events）](#proactive-events)。

当开关和输入布尔（Input Boolean）改变状态时，可以触发 Alexa 例程。

要启用此功能，开关和输入布尔（Input Boolean）会作为门窗传感器出现在 Alexa 例程的"when"菜单中。这是因为 Alexa 不支持从开关类型的设备触发例程，只支持从门窗传感器和运动传感器触发。在此菜单中选择一个开关时，`Open` 对应 `on`，`Close` 对应 `off`。

<p class='img'>
<a href='/home-assistant/images/integrations/alexa/alexa_app_switch_trigger.png' target='_blank'>
  <img height='460' src='/home-assistant/images/integrations/alexa/alexa_app_switch_trigger.png' alt='Screenshot: Alexa App Switch Routine Trigger'/></a>
</p>

### 计时器

使用 _"turn on"_ 语句启动计时器。

- _"Alexa，打开洗衣机。"_

使用 _"turn off"_ 语句取消计时器。

- _"Alexa，关闭洗衣机。"_

暂停和重启 Home Assistant 中的计时器实体。

- _"Alexa，暂停微波炉。"_
- _"Alexa，暂停低温慢煮机。"_
- _"Alexa，重启微波炉。"_

{% important %}
为避免与 Alexa 内置的计时器功能产生冲突，计时器实体的友好名称中不应包含"timer"一词。
{% endimportant %}

### 吸尘器

支持 _"turn on"_ 和 _"turn off"_ 语句。支持暂停和恢复。

- _"Alexa，打开吸尘器。"_
- _"Alexa，暂停吸尘器。"_
- _"Alexa，重启吸尘器。"_

### 阀门

Alexa 原生不支持阀门。因此在 Alexa 中，它们被表示为未知类型的设备。

#### 打开/关闭

Home Assistant 为阀门配置了提供 _"open"_ 和 _"close"_ 语句的语义。

- _"Alexa，打开水阀。"_
- _"Alexa，关闭燃气阀。"_

#### 设置阀门位置

支持设置位置的阀门可以通过百分比进行控制。

- _"Alexa，把 [实体名称] 的位置设为百分之三十。"_
- _"Alexa，把 [实体名称] 的位置增加百分之十。"_
- _"Alexa，把 [实体名称] 的位置减少百分之二十。"_

| 区域设置 | 友好名称同义词             |
| ------- | ------------------------- |
| `en-US` | _"position"_, _"opening"_ |

目前，Alexa 仅支持 `en-US` 区域设置的友好名称同义词。

#### 停止阀门

支持 `stop` 关闭或打开的阀门会有一个额外的开关控件，允许你停止阀门的关闭或打开操作。

### 热水器

支持单、双和三设定点的恒温器。恒温器的温度值也会作为单独的[温度传感器](#sensor)公开。

#### 设置目标温度

- _"Alexa，把锅炉的目标温度设为 50。"_

你可以询问 Alexa 当前温度和当前目标温度。

- _"Alexa，锅炉的目标温度是多少？"_
- _"Alexa，锅炉的当前温度是多少？"_

#### 运行模式

运行模式可以在 UI 中设置。所有 Home Assistant 运行模式都可以设置（仅限英语）。

- _"Alexa，把主锅炉设为 eco。"_

要更改热水器的模式，必须使用确切的语句：

- _"Alexa，把 [实体名称] 设为 [模式语句]。"_

如果热水器实体支持开/关，请将 _"turn on"_ 和 _"turn off"_ 语句与实体名称或模式语句一起使用。

- _"Alexa，打开 [模式语句]。"_
- _"Alexa，关闭 [实体名称]。"_

## 故障排除

<!-- omit in toc -->
### 例程触发器中无法使用二进制传感器

支持 [`device_class`](/home-assistant/integrations/binary_sensor/#device-class) 属性为 `door`、`garage_door`、`opening`、`window`、`motion`、`presence` 的二进制传感器。

使用[实体自定义工具](/home-assistant/docs/configuration/customizing-entities/#changing-the-attributes-of-an-entity)覆盖 `device_class` 属性，以便将 `binary_sensor` 公开给 Alexa。

<!-- omit in toc -->
### 令牌无效且没有可用的刷新令牌

使用 Alexa 应用禁用并重新启用该技能；然后重启 Home Assistant。

## 调试

当日志级别设置为 `debug` 时，Alexa 集成将记录有关状态更新和其他消息的额外信息。将下面相关的行添加到 {% term "`configuration.yaml`" %} 中：

如果通过 Alexa 智能家居技能（Alexa Smart Home Skill）和 Lambda 函数（例如 haaska）使用 Alexa：

```yaml
logger:
  default: info
  logs:
    homeassistant.components.alexa: debug
```

如果使用 Home Assistant Link，你还需要调试 `hass_nubucasa.iot`：

```yaml
logger:
  default: info
  logs:
    homeassistant.components.alexa: debug
    hass_nabucasa.iot: debug
```

[alexa-dev-console]: https://developer.amazon.com/alexa/console/ask
[emulated-hue-integration]: /integrations/emulated_hue/
[generate-long-lived-access-token]: https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens
[alexa-display-categories]: https://developer.amazon.com/docs/alexa/device-apis/alexa-discovery.html#display-categories
[alexa-supported-locales]: https://developer.amazon.com/docs/alexa/device-apis/list-of-interfaces.html
