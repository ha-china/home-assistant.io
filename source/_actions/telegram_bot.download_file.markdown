---
title: "下载文件"
action: telegram_bot.download_file
domain: telegram_bot
response: optional
description: "将由 Telegram 机器人接收的文件下载到本地存储。"
---

使用此动作可将他人发送到你的 Telegram 机器人的文件（例如照片或文档）保存到你的 Home Assistant 存储中。你需要文件 ID，Telegram 会在收到的消息事件中包含该 ID。

{% include actions/ui_header.md %}

要从自动化或脚本中下载文件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **则执行** 部分中，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Telegram bot: 下载文件**。
6. 输入 **文件 ID**，并可选填写 **目录路径** 和 **文件名**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `downloaded_file`。
8. 选择 **保存**。

如果你有多个 Telegram 机器人，请设置 **配置条目 ID** 以选择由哪个机器人下载文件。只有一个机器人时，可以将其留空。

### 界面中的选项

{% options_ui %}
File ID:
  description: "要下载的文件的 ID。它来自收到的消息事件。"
  required: true
Directory path:
  description: "用于保存文件的本地目录。默认为 Home Assistant 配置目录中的 telegram_bot 目录。"
File name:
  description: "保存文件时使用的名称。默认为原始文件名。"
Config entry ID:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `telegram_bot.download_file`：

{% example %}
action: |
  action: telegram_bot.download_file
  data:
    file_id: "{{ trigger.event.data.document.file_id }}"
  response_variable: downloaded_file
{% endexample %}

### YAML 中的选项

{% options_yaml %}
file_id:
  description: "要下载的文件的 ID。它来自收到的消息事件。"
  required: true
  type: string
directory_path:
  description: "用于保存文件的本地目录。默认为 Home Assistant 配置目录中的 telegram_bot 目录。"
  required: false
  type: string
file_name:
  description: "保存文件时使用的名称。默认为原始文件名。"
  required: false
  type: string
config_entry_id:
  description: "要使用的 Telegram 机器人。如果你有多个机器人，则此项为必填。"
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

文件下载完成后，该动作会返回其保存到的本地路径：

- `file_path`：已下载文件的完整路径。

示例响应如下所示：

```yaml
file_path: /config/telegram_bot/my_downloaded_file
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
