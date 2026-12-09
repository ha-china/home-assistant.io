---
description: Azure Service Bus 集成的设置
ha_release: 0.102
ha_domain: azure_service_bus
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Azure Service Bus** {% term integration %} 集成允许您从 Home Assistant 内部向 [Azure Service Bus](https://azure.microsoft.com/products/service-bus/) 发送消息。

## 首次设置

这里假设您已经拥有 Azure 账户。如果没有，请[在此处](https://azure.microsoft.com/free/)创建一个免费账户。

您需要创建一个 Service Bus 命名空间，可以按照[此指南](https://learn.microsoft.com/azure/service-bus-messaging/service-bus-quickstart-portal#create-a-namespace-in-the-azure-portal)操作。

然后，您必须为 Service Bus 创建一个具有 `Send` 权限的共享访问策略（Shared Access Policy），或者使用命名空间中的 RootManageAccessKey（该密钥具有额外的权限，包括管理事件中心（event hub）和侦听，这些对于此用途并非必需）。有关 Service Bus 安全性的更多详细信息，请[前往此处](https://learn.microsoft.com/azure/service-bus-messaging/service-bus-authentication-and-authorization#shared-access-signature)。或者，您也可以仅为一个队列或主题创建专用密钥，以将访问限制为仅该队列或主题。

一旦您获得了带有 `Send` 策略的连接字符串，就可以设置集成本身了。

{% important %}
在 Home Assistant 中使用之前，您要发送到的队列或主题必须已存在于 Service Bus 命名空间中。有关如何设置队列，请参见[此处](https://docs.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quickstart-portal)；有关如何设置主题和订阅，请参见[此处](https://docs.microsoft.com/en-us/azure/service-bus-messaging/service-bus-quickstart-topics-subscriptions-portal)。
{% endimportant %}

## 配置

将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
notify:
  - platform: azure_service_bus
    connection_string: !secret servicebus_connection_string
    topic: t-test
  - platform: azure_service_bus
    connection_string: !secret servicebus_connection_string
    queue: q-test
```

{% configuration %}
name:
  description: 设置可选参数 `name` 可以创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。
  required: false
  type: string
  default: notify
connection_string:
  description: 在 Azure 门户中找到的连接字符串，密钥中需带有 `send` 权限。
  required: true
  type: string
queue:
  description: 用于发送通知的队列。
  required: exclusive
  type: string
topic:
  description: 用于发送通知的主题。
  required: exclusive
  type: string
{% endconfiguration %}

{% tip %}
如果您计划发送 Home Assistant 中一个或多个实体的所有状态变化，应考虑改用 [Azure Event Hub](/home-assistant/integrations/azure_event_hub/) 集成。
{% endtip %}

## 用法

通知服务会将提供的数据转换为服务总线上的 JSON 对象。`message` 字段始终会被设置，而 `target` 和 `title` 字段是可选的，只有在设置了的情况下才会包含在服务总线消息中。在 `data` 部分中提供的任何输入，都会被平铺到 JSON 对象的根层级，并遵循所给定的结构。data 部分中提供的所有输入都将包含在消息中。

请参见下面的示例，了解自动化触发器如何转换为服务总线上的消息。

```yaml
automation:
  - alias: "Sunset Service Bus message"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: notify.test_queue
        data:
          message: "Sun is going down"
          title: "Good evening"
          data:
            sun_direction: "Down"
            custom_field: 123
            custom_object:
              trigger_more: true
              explain: "It's starting to get dark"
```

可以从队列或主题订阅中获取的消息：

```json
{
  "message": "Sun is going down",
  "title": "Good evening",
  "sun_direction": "Down",
  "custom_field": 123,
  "custom_object": {
    "trigger_more": true,
    "explain": "It's starting to get dark"
  }
}
```
