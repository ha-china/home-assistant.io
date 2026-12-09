---
description: 关于如何在 Home Assistant 中集成 NETGEAR LTE 调制解调器的说明。
ha_release: 0.72
ha_domain: netgear_lte
---

Home Assistant 的 **NETGEAR LTE** {% term integration %}（集成）允许您观察和控制 [NETGEAR LTE 调制解调器](https://www.netgear.com/home/mobile-wifi/lte-modems/)。

目前 Home Assistant 支持以下设备类型：

- 通知
- 传感器
- 二进制传感器

该集成支持通过 SMS 发送通知、以事件形式报告收到的 SMS，并通过多个传感器和二进制传感器报告调制解调器及连接状态。

{% note %}
不支持拆分长 SMS 消息，因此通知最多只能包含 70 个字符。使用精简 GSM-7 字符集的简单消息最多可包含 160 个字符。大多数表情符号不受支持。
{% endnote %}

{% include integrations/config_flow.md %}

## 通知动作

该集成会创建一个与集成条目名称匹配的 `notify` 动作。默认情况下，这是设备的型号名称。

## 事件

### 事件 `netgear_lte_sms`

到达调制解调器收件箱的消息会以 `netgear_lte_sms` 类型的事件发送，包含以下内容。

| 事件数据属性 | 描述                                     |
| -------------------- | ---------------------------------------- |
| `host`               | 接收该消息的调制解调器。
| `sms_id`             | 所收到消息的收件箱 ID。
| `from`               | 消息的发送者。
| `message`            | SMS 消息内容。

{% include integrations/actions.md %}

## 示例

以下自动化示例使用 [Conversation](/home-assistant/integrations/conversation/) 集成处理收到的 SMS 消息，然后将该消息从收件箱中删除。

```yaml
automation:
  - alias: "SMS conversation"
    triggers:
      - trigger: event
        event_type: netgear_lte_sms
    actions:
      - action: conversation.process
        data:
          text: "{{ trigger.event.data.message }}"
      - action: netgear_lte.delete_sms
        data:
          host: "{{ trigger.event.data.host }}"
          sms_id: "{{ trigger.event.data.sms_id }}"
```
