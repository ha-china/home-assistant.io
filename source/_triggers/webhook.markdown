---
title: "Webhook"
trigger: webhook
domain: homeassistant
description: "当 Home Assistant 收到发送到 webhook 地址的网络请求时触发。"
related_triggers:
  - event
  - template
---

当其他应用或服务需要在 Home Assistant 中启动自动化时，**Webhook** 触发器非常有用。每个 webhook 都有自己的保密地址。当应用或服务向该地址发送网络请求时，触发器就会做出反应。例如，构建服务器可以通知你构建失败，或者手机快捷方式可以启动一个场景。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 搜索并选择 **Webhook** 触发器。
   - 结果：Home Assistant 会填入一个难以猜测的 **Webhook ID**。
5. 要复制 webhook 的地址，请选择 **复制 URL 到剪贴板** {% icon "mdi:content-copy" %}。
   - 在应该启动该自动化的应用或服务中使用此地址。
6. 可选：要更改 webhook 接受哪些请求，请选择 **Webhook 设置** {% icon "mdi:cog" %}。
   - 选择要允许的请求方法：**GET**、**HEAD**、**POST** 或 **PUT**。
   - 要接受来自本地网络之外的请求，请关闭 **仅可从本地网络访问**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Webhook ID:
  description: webhook 的 ID。webhook 的地址是 `/api/webhook/` 加上此 ID。请像对待密码一样对待此 ID，并保密。
  required: true
Webhook settings:
  description: |
    - webhook 接受的请求方法：**GET**、**HEAD**、**POST** 和 **PUT**。默认为 **POST** 和 **PUT**。
    - **仅可从本地网络访问**：开启后，webhook 仅接受来自本地网络的请求。默认开启。
  required: false
{% endoptions_ui %}

## 在 Home Assistant Link 中使用 webhook

使用 [Home Assistant Link](/home-assistant/link/)，webhook 会获得一个公开地址。应用和服务随后可以从任何地方访问它，而无需将你的 Home Assistant 暴露在互联网上。

1. 在自动化中，选择触发器上的 **Webhook 设置** {% icon "mdi:cog" %}，并关闭 **仅可从本地网络访问**。然后选择 **保存**。
   - 通过 Home Assistant Link 的请求不算作本地请求，因此 webhook 必须接受来自本地网络之外的请求。仅接受本地请求的 webhook 不会出现在 Home Assistant Link webhook 列表中。
2. 前往 {% my link title="**设置** > **Home Assistant Link**" %}，并选择 **Webhooks**。
3. 在你的自动化旁边，打开开关。
   - 结果：对话框会显示 webhook 的 **公开地址**。
4. 在应用或服务中使用该公开地址。以后要再次查看该地址，请选择自动化旁边的 **管理**。

## 向 webhook 发送请求

要启动自动化，请向 webhook 的地址发送网络请求，例如使用 **curl** 命令行程序。在示例中，请将地址替换为你通过 **复制 URL 到剪贴板** 复制的地址。此示例通过 POST 请求发送表单数据：

```shell
curl -X POST -d 'key=value&key2=value2' \
  http://YOUR_HOME_ASSISTANT_ADDRESS/api/webhook/YOUR_WEBHOOK_ID
```

要发送 JSON 数据，请将 `Content-Type` 标头设置为 `application/json`：

```shell
curl -X POST -H "Content-Type: application/json" -d '{ "key": "value" }' \
  http://YOUR_HOME_ASSISTANT_ADDRESS/api/webhook/YOUR_WEBHOOK_ID
```

如果你已使用 SSL/TLS 保护了 Home Assistant，请使用 HTTPS 地址。

自动化可以在模板中使用请求的数据。表单数据位于 `trigger.data` 中，JSON 数据位于 `trigger.json` 中，URL 查询参数位于 `trigger.query` 中。有关所有属性，请参阅 [Webhook 触发器](/home-assistant/docs/automation/trigger-data/#webhook-triggers)。

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: webhook`。一个基本示例如下所示：

{% example %}
trigger: |
  trigger: webhook
  webhook_id: "YOUR_WEBHOOK_ID"
{% endexample %}

当 Home Assistant 收到对 `/api/webhook/YOUR_WEBHOOK_ID` 的请求时，此配置会运行。默认情况下，webhook 仅接受来自本地网络的 POST 和 PUT 请求。要更改此设置，请使用 `allowed_methods` 和 `local_only`。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `webhook`。
  required: true
  type: string
webhook_id:
  description: webhook 的 ID。webhook 的地址是 `/api/webhook/` 加上此 ID。你也可以使用[模板](/home-assistant/docs/templating/)。
  required: true
  type: [string, template]
allowed_methods:
  description: webhook 接受的请求方法。可以使用 `GET`、`HEAD`、`POST` 和 `PUT`。
  required: false
  type: list
  default: "[POST, PUT]"
local_only:
  description: 设置为 `true` 表示仅接受来自本地网络的请求。设置为 `false` 表示也接受来自互联网的请求，包括通过 Home Assistant Link 的请求。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

此示例基于触发器变量，为 webhook ID 使用了模板：

{% example %}
automation: |
  trigger_variables:
    webhook_id_variable: "template_webhook_id"
  triggers:
    - trigger: webhook
      webhook_id: "{{ webhook_id_variable }}"
      allowed_methods:
        - POST
{% endexample %}

## Webhook 安全性

webhook 不需要密码或令牌。任何知道 webhook ID 的人都可以向它发送请求。为确保 webhook 的安全：

- 不要将 webhook 用于具有破坏性或可能造成安全问题的自动化。例如，不要使用 webhook 来解锁门锁或打开车库门。
- 像对待密码一样对待 webhook ID：使用难以猜测的唯一值，并保密。
- 不要从公共来源（包括蓝图）复制 webhook ID。始终自己创建。
- 如果不需要从互联网访问，请保持 **仅可从本地网络访问**（`local_only`）开启。

## 值得了解的信息

- Home Assistant 在设置触发器时（即自动化加载、重新加载或开启时）只渲染一次 `webhook_id` 模板。当 webhook 调用到来时，或模板所使用的状态发生变化时，它不会再次渲染该模板。在 **等待触发器** 步骤中，Home Assistant 会在每次等待开始时渲染模板，并且模板可以使用本次运行的变量。
- 多个触发器可以使用相同的 webhook ID，包括在不同自动化中的触发器。它们都会对每个请求做出反应。请为它们设置相同的 webhook 设置，因为 Home Assistant 使用它最先设置的触发器的设置。
- 通过 Home Assistant Link 的请求不算作本地请求。这包括 Home Assistant Link 的 webhook 地址和 Home Assistant Link 的远程访问地址。
- Home Assistant 几乎总是以 `200 OK` 回应 webhook 请求，这样任何人都无法得知某个 webhook ID 是否存在。当 webhook ID 不存在时，或当来自本地网络之外的请求到达仅接受本地请求的 webhook 时，它也会回应 `200 OK`。只有不被允许的请求方法才会得到 `405 Method Not Allowed`。如果 webhook 没有反应，请查看 {% my logs title="**设置** > **系统** > **日志**" %} 中的日志。
- **HEAD** 请求总是得到 `200 OK`，以便应用和服务可以检查该地址是否存在。如果 **HEAD** 不在允许的方法之列，触发器不会对其做出反应。

{% include triggers/try_it.md %}

对于此触发器，请按照[向 webhook 发送请求](#sending-a-request-to-a-webhook)中所述，向 webhook 的地址发送请求。

{% include triggers/more_examples.md %}

### 自动化：构建失败时发送通知

当你的构建服务器报告构建失败时，向你的手机发送通知。设置构建服务器在构建失败时向 webhook 的地址发送 POST 请求。

- **触发器**：Webhook
  - **Webhook ID**：Home Assistant 生成的 ID
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：构建失败。

{% details "构建失败时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when a build fails"
  triggers:
    - trigger: webhook
      webhook_id: "YOUR_WEBHOOK_ID"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The build failed."
{% endexample %}

{% enddetails %}

### 自动化：转发请求中的消息

当 NAS 上的备份软件完成一个任务时，它可以发送一条带有消息的 JSON 请求，例如 `{ "message": "Backup finished" }`。此自动化会将该消息发送到你的手机。设置备份软件向 webhook 的地址发送带有 JSON 主体的 POST 请求。

- **触发器**：Webhook
  - **Webhook ID**：Home Assistant 生成的 ID
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：来自请求的消息（`{{ trigger.json.message }}`）

{% details "转发请求中消息的 YAML 示例" %}

{% example %}
automation: |
  alias: "Forward messages from the NAS"
  triggers:
    - trigger: webhook
      webhook_id: "YOUR_WEBHOOK_ID"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "{{ trigger.json.message }}"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
