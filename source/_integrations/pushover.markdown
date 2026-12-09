---
description: 关于如何将 Pushover 通知添加到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: pushover
---

[Pushover action](https://pushover.net/) 是 notify 集成的一个平台。这允许集成使用 Pushover 向用户发送消息。

## 前提条件

要获取 API 密钥，您需要在 Pushover 网站上[注册一个应用](https://pushover.net/apps/clone/home_assistant)。您的 Pushover 用户密钥可以在 [Pushover 仪表盘](https://pushover.net/dashboard)上找到。

{% include integrations/config_flow.md %}

## 发送消息

自动化示例：

```yaml
- action: notify.entity_id
  data:
    message: "This is the message"
    title: "Title of message"
    data:
      url: "https://www.home-assistant.io/"
      sound: pianobar
      priority: 0
      attachment: "local/image.png"
```

嵌套的 `data` 部分中特定于集成的值是可选的。

可以使用 `attachment` 参数添加图片附件，该参数必须是本地文件引用（例如：`/tmp/image.png`）。

发送通知时，还可以按照 Pushover [API 文档](https://pushover.net/api)设置可选参数。

## 定向到特定设备

要使用特定的 Pushover 设备，请使用 `target` 进行设置。如果输入的设备之一不存在或在您的 Pushover 账户中已被禁用，则会向您的所有设备发送消息。要发送到所有设备，只需省略 target 属性即可。

```yaml
- action: notify.entity_id
  data:
    message: "This is the message"
    title: "Title of message"
    target:
      - pixel3
      - pixel4a
    data:
      sound: pianobar
      priority: 0
```

## 存活时间（TTL）

使用 `ttl` 参数，可以将消息设置为在一段时间后自动删除。这对于那些在某个时间点之后便失去价值的消息非常有用。`ttl` 参数以秒为单位指定存活时间。在以下示例中，消息将在 6 小时后从目标设备上自动删除。

```yaml
- action: notify.pushover
  data:
    message: "This is the message"
    title: "Title of message"
    target:
      - pixel9
      - johnsmith
    data:
      ttl: 21600
```

## 紧急通知

要使用最高优先级（即每 x 秒重复一次通知（`retry`），持续 y 秒（`expire`）），您必须指定这些参数。`retry` 参数的最小时间为 30 秒。`expire` 参数最大为 10800 秒（3 小时）。如果您定向到多个设备，请确保在应用中启用高级选项“Notification dismissal sync”（通知消除同步），以便能够同时在所有设备上消除警报。

```yaml
- action: notify.entity_id
  data:
    message: "This is the message"
    title: "Title of message"
    target:
      - iphone11pro
    data:
      priority: 2
      sound: "siren"
      expire: 300
      retry: 30
```

### 取消紧急通知

要在紧急通知被确认或过期之前将其取消，请使用 `data` 部分中的 `tags` 字段为消息分配一个或多个标签：

```yaml
- action: notify.pushover
  data:
    message: "Motion detected in garage"
    title: "Alert"
    data:
      priority: 2
      retry: 30
      expire: 3600
      tags: garage_alarm
```

可以以列表形式分配多个标签：

```yaml
- action: notify.pushover
  data:
    message: "Motion detected in garage"
    title: "Alert"
    data:
      priority: 2
      retry: 30
      expire: 3600
      tags:
        - garage_alarm
        - building_a
```

要取消通过特定 Pushover 账户发送的紧急通知，请使用 `pushover.cancel` 动作并选择该账户。在 UI 中，可以从下拉菜单中选择账户；在 YAML 模式下，`entry_id` 字段需要该账户的配置条目 ID：

```yaml
- action: pushover.cancel
  data:
    entry_id: 8955375327824e14ba89e4b29cc3ec9a
    tag: garage_alarm
```

省略 `tag` 字段将取消所选账户当前所有正在跟踪的紧急通知：

```yaml
- action: pushover.cancel
  data:
    entry_id: 8955375327824e14ba89e4b29cc3ec9a
```

标签是针对每条消息独立匹配的。如果一条消息带有多个标签，只要其中任何一个标签与提供给 `pushover.cancel` 的标签匹配，该消息就会被取消。

如果配置了多个 Pushover 账户，`pushover.cancel` 仅影响通过 `entry_id` 选择的账户。要取消多个账户的通知，请对每个账户分别调用一次该动作。

{% note %}
回执跟踪保存在内存中。Home Assistant 重启时回执会丢失。在这种情况下，重启之前发送的紧急通知必须自然过期，或通过 Pushover 应用手动取消。
{% endnote %}

## 示例

要使用通知，请参阅[自动化入门页面](/home-assistant/getting-started/automation/)。

下面显示了由 Alexa 集成针对某个意图（intent）触发的通知示例，其中还使用了[模板](/home-assistant/docs/templating/)来生成消息：

```yaml
# Example configuration.yaml entries
alexa:
  intents:
    LocateIntent:
      action:
        action: notify.notify
        data:
          message: "The location of {{ User }} has been queried via Alexa."
          title: "Home Assistant"
          target: pixel
          data:
            sound: falling
            url: "https://www.home-assistant.io/"
            attachment: "/tmp/image.png"
```
