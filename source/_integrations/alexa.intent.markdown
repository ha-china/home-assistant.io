---
title: "Amazon Alexa 自定义技能"
description: "关于如何构建您的 Alexa/Amazon Echo 自定义命令以连接 Home Assistant 的说明。"
ha_release: "0.10"
ha_domain: alexa
related:
  - docs: /docs/configuration/
    title: 配置文件
---

## 我想构建与 Echo 配合使用的自定义命令

内置的 Alexa 集成允许您将 Home Assistant 集成到 Alexa/Amazon Echo 中。此集成允许您通过语音查询信息并在 Home Assistant 中执行操作。Home Assistant 不提供内置语句，但提供了一个框架供您定义自己的语句。

<lite-youtube videoid="1Ke3mtWd_cQ" videotitle="Home Assistant integration for Amazon Echo" posterquality="maxresdefault"></lite-youtube>

### 要求

- Amazon 开发者账户。您可以[在此](https://developer.amazon.com)注册。
- 如果您想使用 Alexa 自定义技能 API，需要一个 [AWS 账户](https://aws.amazon.com/free/)。您的 Alexa 自定义技能的一部分将托管在 [AWS Lambda](https://aws.amazon.com/lambda/pricing/) 上。不过，您无需担心费用，因为 AWS Lambda 每月免费提供多达 100 万次请求和 1GB 的出站数据传输。
- Alexa 自定义技能 API 还要求您的 Home Assistant 实例能够通过互联网使用由 [Amazon 认可的证书颁发机构](https://ccadb-public.secure.force.com/mozilla/IncludedCACertificateReport)签署的证书，通过端口 443 上的 HTTPS 访问。这是为了能够进行账户关联。请阅读[我们的博客](/home-assistant/blog/2015/12/13/setup-encryption-using-lets-encrypt/)了解如何为 Home Assistant 设置加密。在运行 {% term "Home Assistant Operating System" %} 时，使用 [Duck DNS](/home-assistant/addons/duckdns/) 附加组件（add-on）是最简单的方法。

### 创建您的 Amazon Alexa 自定义技能

- 登录 [Amazon 开发者控制台][amazon-dev-console]
- 点击控制台顶部的 Alexa 按钮
- 点击右上角蓝色的“Create Skill”按钮
  - 要添加的模型：Custom
  - 名称：HomeAssistantIntentsSkill（或您想为该技能起的任何名称）
  - 托管方法：Provision your own

您可以使用这个[经过特殊尺寸调整的 Home Assistant 标志][large-icon]作为大图标，[这个][small-icon]作为小图标。

### 创建您的 Lambda 函数

Alexa 自定义技能将触发一个 AWS Lambda 函数来处理请求，我们将编写一小段代码作为 Lambda 函数托管，其作用基本上是将请求重定向到您的 Home Assistant 实例，然后 Home Assistant 中的 Alexa 集成将处理该请求并发回响应。您的 Lambda 函数会将响应传回给 Alexa。

好了，开始吧。您首先需要登录您的 [AWS 控制台](https://console.aws.amazon.com/)，如果您还没有 AWS 账户，可以[在此](https://aws.amazon.com/free/)创建一个享有 12 个月免费套餐的新用户。如果您的账户已经超过前 12 个月，您也无需担心费用，AWS 为所有用户每月免费提供多达 100 万次 Lambda 请求、1GB 出站数据和无限入站数据。详情请参阅 [Lambda 定价](https://aws.amazon.com/lambda/pricing/)。

#### 为 Lambda 创建 IAM 角色

登录 [AWS 控制台](https://console.aws.amazon.com/)后，您需要做的第一件事是为 Lambda 执行创建一个 IAM 角色。AWS 有非常严格的访问控制，您必须显式定义并分配权限。

- 点击顶部导航栏中的 `Service`，展开菜单以显示所有 AWS 服务，点击 `Security, Identity, & Compliance` 部分下的 `IAM` 以进入 IAM 控制台。或者您也可以使用这个[链接](https://console.aws.amazon.com/iam/home)
- 点击左侧面板中的 `Roles`，然后点击 `Create role`，在向导的第一页选择 `AWS Service` -> `Lambda`，然后点击 `Next: Permissions`
- 选择 `AWSLambdaBasicExecutionRole` 策略，然后点击 `Next: Tags`。（提示：您可以使用搜索框来筛选策略）

<p class='img'>
  <img src='/home-assistant/images/integrations/alexa/create_iam_role_attach_permission.png' alt='Screenshot: Attach permission policy to IAM role'>
</p>

- 您可以跳过 `Add tags` 页面，点击 `Next: Review`。
- 为您的新角色起一个名称，例如 `AWSLambdaBasicExecutionRole-Intents`，然后点击 `Create role` 按钮。现在您应该能在角色列表中找到您的新角色了。

#### 创建 Lambda 函数并添加代码

接下来您需要创建一个 Lambda 函数。

- 点击顶部导航栏中的 `Service`，展开菜单以显示所有 AWS 服务，点击 `Compute` 部分下的 `Lambda` 以进入 Lambda 控制台。或者您也可以使用这个[链接](https://console.aws.amazon.com/lambda/home)
- **重要** 您当前的区域将显示在右上角。请根据您的 Amazon 账户所在国家/地区确保选择了正确的区域：
  - 英语（US）或英语（CA）技能使用 **US East (N.Virginia)** 区域
  - 英语（UK）、英语（IN）、德语（DE）、西班牙语（ES）或法语（FR）技能使用 **EU (Ireland)** 区域
  - 日语和英语（AU）技能使用 **US West (Oregon)** 区域。
- 点击左侧导航栏中的 `Functions`，显示您的 Lambda 函数列表。
- 点击 `Create function`，选择 `Author from scratch`，然后输入一个 `Function name`。
- 选择 `Python 3.x` 作为 `Runtime`（选择可用的最新 Python 3 版本）。
- 选择 *Use an existing role* 作为 `Execution role`，然后从 `Existing role` 列表中选择您刚创建的角色。
- 点击 `Create function`，然后您就可以配置 Lambda 函数的详细信息了。
- 在 `Configuration` 选项卡下，展开 `Designer`，然后点击面板左侧的 `+ Add trigger`，并从下拉列表中选择 `Alexa Skills Kit`，为您的 Lambda 函数添加一个 Alexa Skills Kit 触发器。
- 稍微向下滚动，您需要输入上一步创建的技能的 `Skill ID`。（您可能需要切换回 Alexa 开发者控制台来复制 `Skill ID`）。
- 点击图表中间的 Lambda 函数图标并向下滚动，您会看到一个 `Function code` 窗口。
- 清除示例代码，并从这个 [GitHub Gist](https://gist.github.com/lpomfrey/97381cf4316553b03622c665ae3a47da) 复制 Python 脚本。
- 点击 `Function code` 窗口的 `Deploy` 按钮。
- 再次向下滚动并选择 `Configuration` 选项卡，在左侧您现在会找到 `Environment variables`，点击 `Edit` 按钮，并根据需要添加以下环境变量：
  - BASE_URL *（必填）*：您的 Home Assistant 实例的互联网可访问 URL，如有需要请包含端口。*不要包含末尾的 `/`*。
  - NOT_VERIFY_SSL *（可选）*：如果您没有有效的 SSL 证书或使用自签名证书，可设置为 *True* 以忽略 SSL 问题。
  - DEBUG *（可选）*：设置为 *True* 以记录调试消息。
  - LONG_LIVED_ACCESS_TOKEN *（可选，不推荐）*：您将在后面的步骤中将 Alexa 自定义技能与您的 Home Assistant 用户账户关联，因此这里不需要使用长期访问令牌。但是，您从登录流程获得的访问令牌只有 30 分钟的有效期。使用测试数据中的访问令牌来测试 Lambda 函数会很困难。所以为了方便，您可以从测试数据中移除访问令牌，[生成一个长期访问令牌][generate-long-lived-access-token]放在这里，这样函数将回退为从环境变量中读取令牌。（提示：您没有为环境变量启用安全存储，因此保存在这里的令牌并不那么安全。您应该只将其用于调试和测试目的。调试完成后，您应该移除并删除该长期访问令牌。）
- 点击 `Save` 按钮保存您的环境变量。
- 接下来，复制页面顶部显示的 ARN，它是这个 Lambda 函数的标识。
  - 返回您的 Alexa 技能，进入左侧的 Custom->Endpoint 菜单选项。
  - 将 ARN 值粘贴到“Default Region”中。注意：在完成上述为 AWS Lambda 函数添加 Alexa Skills Kit 触发器（在上一步中完成）的步骤之前，您将无法执行此操作。

### 账户关联

Alexa 可以将您的 Amazon 账户与您的 Home Assistant 账户关联。这样 Home Assistant 就能确保只有经过身份验证的 Alexa 请求才会被执行。要关联账户，您必须确保您的 Home Assistant 实例可以从互联网访问。

- 登录 [Amazon 开发者控制台][amazon-dev-console]
- 进入 `Alexa Skills` 页面。
- 找到您刚创建的技能，点击 `Actions` 列中的 `Edit`。
- 在构建页面左侧的导航栏中点击 `ACCOUNT LINKING`
- 输入所有必需的信息。假设您的 Home Assistant 可以通过 `https://[YOUR HOME ASSISTANT URL:PORT]` 访问
  - `Authorization URI`：`https://[YOUR HOME ASSISTANT URL]/auth/authorize`
  - `Access Token URI`：`https://[YOUR HOME ASSISTANT URL]/auth/token`
    - 注意：您必须使用有效/受信任的 SSL 证书和端口 443，账户关联才能正常工作
  - `Client ID`：
    - 如果您在美国，使用 `https://pitangui.amazon.com/`
    - 如果您在欧洲，使用 `https://layla.amazon.com/`
    - 如果您在日本或澳大利亚，使用 `https://alexa.amazon.co.jp/`

    这里的末尾斜杠很重要。

  - `Client Secret`：输入任何您喜欢的内容，Home Assistant 不检查此字段
  - `Client Authentication Scheme`：确保您选择了 *Credentials in request body*。Home Assistant 不支持 *HTTP Basic*。
  - `Scope`：输入 `intent`。Home Assistant 目前不使用它，将来当我们允许更细粒度的访问控制时可能会使用。
- 您可以将 `Domain List` 和 `Default Access Token Expiration Time` 留空。

<p class='img'>
  <img src='/home-assistant/images/integrations/alexa/account_linking.png' alt='Screenshot: Account Linking'>
</p>

- 点击右上角的 `Save` 按钮。
- 接下来，您将使用 Alexa 移动应用或 [Alexa 网页版应用](http://alexa.amazon.com/)来关联您的账户。
  - 打开 Alexa 应用，导航到 `Skills` -> `Your Skills` -> `Dev Skills`
  - 点击您刚创建的自定义技能。
  - 点击 `Enable`。
  - 将打开一个新窗口，引导您进入 Home Assistant 的登录页面。
  - 成功登录后，您将被重定向回 Alexa 应用。

### 配置您的 Amazon Alexa 技能

Alexa 基于意图（intent）工作。每个意图都有一个名称和变量槽位。例如，一个带有包含 `User` 的槽位的 `LocateIntent`。示例意图模式：

```json
{
  "intents": [
    {
      "intent": "LocateIntent",
      "slots": [
      {
          "name": "User",
          "type": "AMAZON.US_FIRST_NAME"
        }]
    },
    {
      "intent": "WhereAreWeIntent",
      "slots": []
    }
  ]
}
```

要将这些意图绑定到用户所说的语句，您需要定义话语（utterance）。示例话语可以如下所示：

```text
LocateIntent Where is {User}
LocateIntent Where's {User}
LocateIntent Where {User} is
LocateIntent Where did {User} go

WhereAreWeIntent where we are
```

这意味着我们现在可以问 Alexa 诸如以下的问题：

- Alexa，问 Home Assistant Paul 在哪里
- Alexa，问 Home Assistant 我们在哪里

## 配置 Home Assistant

激活后，Alexa 集成将使用 Home Assistant 的原生意图支持来处理传入的意图。如果您想基于意图执行操作，请使用 [`intent_script`](/home-assistant/integrations/intent_script) 集成。

要启用 Alexa，请将以下条目添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
alexa:
```

### 使用场景

Alexa 集成最有用的应用之一是直接调用场景（scene）。通过在 Home Assistant 端进行一些简单的设置，并让 Alexa 知道您想运行哪些场景，就可以轻松实现。

首先，我们将配置 Alexa。在 Amazon Interaction 模块中，将以下内容添加到意图模式中：

```json
{
  "intent": "ActivateSceneIntent",
  "slots":
  [
    {
      "name" : "Scene",
      "type" : "Scenes"
    }
  ]
}
```

然后创建一个名为 `Scenes` 的自定义槽位类型，列出您想要控制的每个场景：

<p class='img'>
<img src='/home-assistant/images/integrations/alexa/scene_slot.png' />
用于场景支持的自定义槽位类型。
</p>

名称必须与场景名称完全匹配（不含下划线——反正 Amazon 会丢弃它们，我们稍后会通过模板将它们映射回去）。

在新的 Alexa Skills Kit 中，您还可以为槽位类型的值创建同义词，这些同义词可以在话语中代替基础值使用。在发送到 Alexa API 端点的意图请求中，同义词将被替换为其关联的槽位值，但前提是没有多个同义词匹配。否则，将使用所说的那个同义词的值。

如果您想在同义词值旁边使用 `Optional ID` 字段或代替它使用，只需在模板变量末尾附加“_Id”，例如 `Scene_Id`。

<p class='img'>
<img src='/home-assistant/images/integrations/alexa/scene_slot_synonyms.png' />
带同义词的自定义槽位值。
</p>

添加一个示例话语：

```text
ActivateSceneIntent activate {Scene}
```

然后将该意图添加到 Home Assistant 配置文件的 `intent_script` 部分中：


```yaml
intent_script:
  ActivateSceneIntent:
    action:
      action: scene.turn_on
      target:
        entity_id: scene.{{ Scene | replace(" ", "_") }}
      data:
        id: {{ Scene_Id }}
    speech:
      type: plain
      text: OK
```


这里我们使用[模板]来获取我们告诉 Alexa 的名称，例如 `downstairs on`，并将空格替换为下划线，使其变成 Home Assistant 所期望的 `downstairs_on`。

现在说 `Alexa ask Home Assistant to activate <某个场景>`，Alexa 就会为您激活该场景。

### 添加脚本

我们可以轻松地将上述想法扩展到脚本（script）上。和之前一样，为脚本添加一个意图：

```json
{
  "intent": "RunScriptIntent",
  "slots":
  [
    {
      "name" : "Script",
      "type" : "Scripts"
    }
  ]
}
```

创建一个名为 `Scripts` 的自定义槽位类型，列出您想要运行的每个脚本：

<p class='img'>
<img src='/home-assistant/images/integrations/alexa/script_slot.png' />
用于脚本支持的自定义槽位类型。
</p>

添加一个示例话语：

```text
RunScriptIntent run {Script}
```

然后将该意图添加到 Home Assistant 配置文件的 intent_script 部分中：


```yaml
intent_script:
  RunScriptIntent:
    action:
      action: script.turn_on
      target:
        entity_id: script.{{ Script | replace(" ", "_") }}
    speech:
      type: plain
      text: OK
```


现在说 `Alexa ask Home Assistant to run <某个脚本>`，Alexa 就会为您运行该脚本。

### 支持启动请求

有时您可能想响应由诸如“Alexa, Red Alert!”之类的命令发起的启动请求。

首先，您需要获取技能 ID：

- 登录 [Amazon 开发者控制台][amazon-dev-console]
- 点击控制台顶部的 Alexa 按钮
- 点击 Alexa Skills Kit Get Started 按钮
  - 找到您想要支持启动请求的技能
  - 点击“View Skill ID”链接并复制该 ID

配置与意图相同，区别在于您将使用您的技能 ID 而不是意图名称。

```yaml
intent_script:
  amzn1.ask.skill.08888888-7777-6666-5555-444444444444:
    action:
      action: script.turn_on
      target:
        entity_id: script.red_alert
    speech:
      type: plain
      text: OK
```

### 支持会话结束请求

有时您可能想对由于缺少语音响应而发起的会话结束请求做出处理。

首先，您需要获取技能 ID：

- 登录 [Amazon 开发者控制台][amazon-dev-console]
- 点击控制台顶部的 Alexa 按钮
- 点击 Alexa Skills Kit Get Started 按钮
  - 找到您想要支持启动请求的技能
  - 点击“View Skill ID”链接并复制该 ID

配置与意图相同，区别在于您将使用您的技能 ID 而不是意图名称。

```yaml
intent_script:
  amzn1.ask.skill.08888888-7777-6666-5555-444444444444:
    speech:
      text: It is late already. Do I turn off lights ?
    reprompt:
      text: Do I turn off lights ?
  AMAZON.YesIntent:
    speech:
      text: Done. Good night!
    action:
      action: switch.turn_off
      target:
        entity_id:
          - switch.room1
          - switch.room2
  AMAZON.NoIntent:
    speech:
      text: Alright
  amzn1.ask.skill.08888888-7777-6666-5555-444444444444.SessionEndedRequest:
    action:
      action: switch.turn_off
      target:
        entity_id:
          - switch.room1
          - switch.room2
```

## 赋予 Alexa 一些个性

在上面的示例中，我们让 Alexa 在成功完成任务时说 `OK`。这很有效，但有点乏味！我们可以再次使用[模板]来增添一些趣味。

首先创建一个名为 `alexa_confirm.yaml` 的文件，其中包含类似以下的内容（来吧，发挥创意！）：


```text
>
  {{ [
    "OK",
    "Sure",
    "If you insist",
    "Done",
    "No worries",
    "I can do that",
    "Leave it to me",
    "Consider it done",
    "As you wish",
    "By your command",
    "Affirmative",
    "Yes oh revered one",
    "I will",
    "As you decree, so shall it be",
    "No Problem"
  ] | random }}
```


然后，在您原本会为响应放置简单文本（如 `OK`）的地方，将其替换为对该文件的引用，这样：

```yaml
text: OK
```

就变成了：

```yaml
text: !include alexa_confirm.yaml
```

现在 Alexa 每次都会以随机短语回应。您可以将这个 include 用于任意多个不同的意图，这样您只需创建一次列表即可。

## 解决必须说出技能名称的问题

有时，您想在不使用技能名称的情况下运行脚本或场景意图。例如，说“Alexa `<某个脚本>`”而不是“Alexa ask Home Assistant to run `<某个脚本>`”，因为前者更简短。

您可以通过使用 Alexa 例程来实现这一点。
1. 在 Alexa 应用中配置一个例程，使其响应您想使用的命令：
   - 例如，“Alexa，打开烘干机”。
2.  确保此例程包含一个自定义动作，其中包含您在技能中配置的完整短语：
     - 例如，“Alexa，问 Home Assistant 运行烘干机脚本”。

[amazon-dev-console]: https://developer.amazon.com
[large-icon]: /images/integrations/alexa/alexa-512x512.png
[small-icon]: /images/integrations/alexa/alexa-108x108.png
[templates]: /docs/templating/
[generate-long-lived-access-token]: https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens
