---
description: 关于如何向 Home Assistant 添加 Discord 通知的说明。
ha_release: 0.37
ha_domain: discord
---

**Discord** {% term integration %} 集成让你可以通过机器人从 Home Assistant 向 [Discord](https://discord.com/) 频道和用户发送通知。你可以将频道或用户添加为通知目标，以便从 UI 发送消息。你可以使用 notify 动作从本地路径或远程 URL 附加文件（例如图片或视频），并使用 Discord embeds 实现富文本格式。

{% note %}
此集成仅用于发送消息。它无法读取传入的 Discord 消息，也无法将其用作自动化的触发器。
{% endnote %}

## 前提条件

### 创建 Discord 应用

要从 Home Assistant 发送通知，首先需要创建一个带有机器人的 Discord 应用：

1. 打开 [Discord Developer Portal](https://discord.com/developers/applications)，选择 **New Application**。
2. 为应用命名并创建它。
3. 在应用设置中，打开 **Bot**。
4. 在 **Token** 下，选择 **Reset Token** 生成机器人令牌并妥善保存。将 Discord 集成添加到 Home Assistant 时需要此令牌。

{% important %}
请使用 **Bot** 页面中的 **bot token**。不要使用 **Public Key** 或其他应用凭据。请像对待密码一样保管机器人令牌，不要与他人分享。
{% endimportant %}

你为应用指定的名称决定了 notify 动作的名称。例如，如果你输入 "Home Assistant Notifications"，该动作将被命名为 `notify.home_assistant_notifications`。

![Discord Developer Portal 中 Bot 页面的截图，显示机器人用户名和令牌控件](/home-assistant/images/integrations/discord/bot.png)

### 在 Discord 服务器上安装机器人

要允许机器人向服务器发送消息：

1. 在 Discord Developer Portal 中，打开你的应用的 **Installation**。
2. 在 **Installation Contexts** 下，确保 **Guild Install** 已启用。**User Install** 不会被此 Home Assistant 集成使用，可以禁用。
3. 在 **Install Link** 下，选择 **Discord Provided Link**。
4. 在 **Guild Install** 的 **Default Install Settings** 下，添加 `bot` scope。
5. 选择机器人所需的权限。要发送通知，请授予 **Send Messages**。如果你计划使用 embeds 或附件，还需授予 **Embed Links** 或 **Attach Files**。
6. 保存更改，复制安装链接，并在浏览器中打开它。
7. 选择 **Add to server**，选择服务器，并授权该应用。

你需要拥有管理服务器的权限才能安装该应用。

![Discord Developer Portal 中 Installation 页面的截图，显示 Guild Install 的 scopes 和权限](/home-assistant/images/integrations/discord/installation.png)

![将 Home Assistant Notifications 机器人添加到服务器的 Discord 授权对话框截图](/home-assistant/images/integrations/discord/authorize.png)

更多信息，请参阅 Discord 的[应用安装文档](https://docs.discord.com/developers/resources/application#install-links)。

### 获取频道 ID

机器人添加到你的服务器后，获取你希望机器人向其发送消息的频道的频道 ID：

1. 打开 Discord，进入 **User Settings** > **Advanced**。
2. 启用 **Developer Mode**。
3. 右键点击频道名称，选择 **Copy Channel ID**。

添加通知目标或调用通知动作时，需要使用频道 ID，或用于私信的用户 ID。

## 将 Discord 集成添加到 Home Assistant

{% include integrations/config_flow.md %}

添加 Discord 集成时，在要求输入 API 密钥时，请输入 Discord 应用 **Bot** 页面中的 **bot token**。

## 通知目标

通知目标是机器人可以向其发送消息的 Discord 频道、用户或私信。你添加的每个目标都会成为一个 `notify` 类型的 {% term entity %} 实体（entity），因此你可以从 UI、自动化或脚本向它发送消息，而无需每次都提供频道或用户 ID。

### 添加通知目标

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 Discord 集成。
2. 在 Discord 机器人旁边，选择 **Add target**。
3. 在 **Target ID** 中，输入你想要向其发送通知的频道、用户或私信的 ID。
4. 选择 **Submit**。

Home Assistant 会创建一个以频道或用户命名的 notify 实体。重复这些步骤以添加更多目标。

### 测试通知目标

添加目标后，你可以先进行测试而无需创建自动化：

1. 前往 {% my developer_services title="**Settings** > **Tools** > **Actions**" %}。
2. 选择 **Notify entity: Send a message** 动作。
3. 在 **Target** 中，选择你的 Discord 目标对应的 notify 实体。
4. 输入一条消息。
5. 选择 **Perform action**。

## 旧版 notify 动作

Discord 还提供一个与你的 Discord 应用名称匹配的 `notify` 动作。当你需要使用 Discord embeds 或文件附件时，请使用此动作，因为 notify 实体不支持这些功能。

### 测试 Discord 通知

设置好集成后，你可以先测试旧版动作而无需创建自动化：

1. 在 Home Assistant 中，前往 {% my tools_actions title="**Settings** > **Tools** > **Actions**" %}。
2. 选择与你的 Discord 应用名称匹配的 `notify` 动作，例如 `notify.home_assistant_notifications`。
3. 输入一条消息。
4. 在 **Target** 中，输入 Discord 频道 ID 或用户 ID。
5. 选择 **Perform action**。

如果该动作没有出现，请检查 Discord 集成是否已成功配置。

## 在自动化中使用 Discord

要从自动化编辑器向通知目标发送消息：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}，创建或编辑一个自动化。
2. 添加一个动作，并选择 **Notify entity: Send a message**。
3. 在 **Target** 中，选择你的 Discord 目标对应的 notify 实体，并输入消息。
4. 保存自动化。

要使用 Discord embeds 或文件附件，请改用旧版 `notify` 动作。下面的示例展示了可用的 Discord 特有选项。

## 设置 Message 条目

`message` 字段将所有输入视为字面文本，包括引号。

例如：`message: Hello, world!` 将按原样显示，而 `message: "Hello, world!"` 则会在消息中包含引号。

## 根据需要设置频道 ID

`target` 字段用于指定消息应发送到的频道 ID。接受的数据类型为单个频道使用 `string`，多个频道使用 `string[]`。

例如：`"someChannelID"` 或 `["someChannelID", "anotherChannelID"]`

## 在同一服务器中提醒用户、角色或链接到其他频道

你可以使用标准的 Discord 方法在服务器内提醒用户、角色和频道。

| 类型      | 格式           |
| --------- | -------------- |
| `User`    | `<@userID>`    |
| `Role`    | `<@&roleID>`   |
| `Channel` | `<#channelID>` |

## Discord 动作数据

以下属性可以放在动作的 `data` 键内以实现扩展功能：

| 属性         | 可选 | 描述                                                                                                                                         |
| ------------ | -------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `images`     | 是       | 要附加到消息的文件。                                                                                                                         |
| `urls`       | 是       | 要从远程 URL 下载并附加到消息的文件。                                                                                                        |
| `verify_ssl` | 是       | 一个布尔值，用于确定在调用 `url` 属性中的远程 URL 时是否应验证 SSL 证书。默认为 `True`。                                                     |
| `embed`      | 是       | [Discord embeds](https://discordpy.readthedocs.io/en/latest/api.html#embed) 数组。*注意*：如果使用 `embed`，`message` 仍然是必需的。         |

要在消息中包含嵌入内容，请在 `embed` 键下使用这些属性：

| 属性          | 可选 | 描述                                                                                                 |
| ------------- | -------- | ---------------------------------------------------------------------------------------------------- |
| `title`       | 是       | 嵌入内容的标题。                                                                                     |
| `description` | 是       | 嵌入内容的描述。                                                                                     |
| `color`       | 是       | 嵌入内容的颜色代码。此值为 *int* 类型。                                                              |
| `url`         | 是       | 为标题设置一个嵌入链接。                                                                             |
| `author`      | 是       | 设置嵌入内容的作者。                                                                                 |
| `footer`      | 是       | 设置嵌入内容的页脚。                                                                                 |
| `thumbnail`   | 是       | 设置嵌入内容的缩略图。                                                                               |
| `image`       | 是       | 设置嵌入内容的图片。                                                                                 |
| `fields`      | 是       | 向嵌入对象添加字段。`name` 和 `value` 为*必填*，`inline` 默认为 *true*。                             |

### 动作示例

```yaml
- action: notify.home_assistant_notifications
  data:
    message: "A message from Home Assistant"
    target: ["1234567890", "0987654321"]
    data:
      images:
        - "/tmp/garage_cam"
        - "/tmp/garage.jpg"
```

### 从远程 URL 获取附件的动作示例

```yaml
- action: notify.home_assistant_notifications
  data:
    message: "A message from Home Assistant"
    target: ["1234567890", "0987654321"]
    data:
      verify_ssl: false
      urls:
        - "https://example.com/image.jpg"
        - "https://example.com/video.mp4"
```

请注意，`verify_ssl` 默认为 `True`，并且任何远程主机都需要添加到你的 [`allowlist_external_urls`](/home-assistant/integrations/homeassistant/#allowlist_external_urls) 列表中。Discord 将附件大小限制为 8MB，超过此大小的任何内容都将被跳过并记录在错误日志中。

### 嵌入动作示例

```yaml
- action: notify.home_assistant_notifications
  data:
    message: ""
    target: ["1234567890", "0987654321"]
    data:
      embed:
        title: 'title'
        description: 'description'
        url: 'https://www.home-assistant.io'
        color: 199363
        author:
          name: 'Author Home Assistant'
          url: 'https://www.home-assistant.io'
          icon_url: 'https://www.home-assistant.io/images/favicon-192x192-full.png'
        footer:
          text: 'Footer Text'
          icon_url: 'https://www.home-assistant.io'
        thumbnail:
          url: 'https://www.home-assistant.io/images/favicon-192x192-full.png'
        image:
          url: 'https://www.home-assistant.io/images/favicon-192x192-full.png'
        fields:
          - name: 'fieldname1'
            value: 'valuename1'
            inline: false
          - name: 'fieldname2'
            value: 'valuename2'
          - name: 'fieldname3'
            value: 'valuename3'
          - name: 'fieldname4'
            value: 'valuename4'
            inline: false
```

## 备注

你可以在频道内通过在消息中使用用户 ID 来提醒任何用户，例如：`<@userid>`，将 `userid` 替换为你复制的 ID。要获取用户 ID，请像上面获取频道 ID 那样，右键点击用户名以复制 ID。

有关创建和授权机器人的更多信息，请参阅 Discord 的[开发者文档](https://docs.discord.com/developers/quick-start/getting-started)。

要有效使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

图片在消息发送时会上传到 Discord。因此，需要提供图片的本地路径（即 `/config/www/garage.jpg`，而不是 `/local/garage.jpg`），并且在消息中发送图片后更新图片不会更新 Discord 中的消息。
