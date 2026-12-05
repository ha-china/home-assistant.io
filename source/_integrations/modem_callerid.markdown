---
description: 将来电显示（Caller ID）传感器集成到 Home Assistant 的说明。
ha_release: '0.40'
ha_domain: modem_callerid
---

**电话调制解调器**（Phone Modem）{% term integration %} 使用可用的调制解调器来收集来电显示信息。它需要一个兼容 Hayes AT 且支持来电显示检测（通过 AT+VCID=1）的调制解调器。通常，任何使用 CX93001 的调制解调器都支持此功能。

当检测到来电时，传感器会变为 `ring`。来电显示信息会单独报告，在传感器处于 `ring` 状态时可能尚未可用。一旦接收到来电显示信息，传感器会变为 `callerid`，可用信息将通过 `cid_name`、`cid_number` 和 `cid_time` 属性公开。铃声停止后，传感器会恢复为 `idle`。

因此，使用来电者姓名或号码的自动化应在 `callerid` 状态而非 `ring` 状态上触发。

此集成还提供一个按钮，用于接听然后挂断电话，以正确拒接来电（通过 ATA 和 ATH）。

{% include integrations/config_flow.md %}

## 兼容性

已报告可与此集成配合使用的型号包括：
- [StarTech.com USB56KEMH2](https://www.startech.com/en-us/networking-io/usb56kemh2)
- Zoom USB Modem Model 3095

无法正常工作的设备：
- [StarTech.com USB56KEM3](https://www.startech.com/en-us/networking-io/usb56kem3)

## 示例

一个自动化示例：

```yaml
automation:
  - alias: "Notify CallerID"
    triggers:
      - trigger: state
        entity_id: sensor.phone_modem
        to: "callerid"
    actions:
      - action: notify.notify
        data:
          message: "Call from {{ state_attr('sensor.phone_modem', 'cid_name') }} at {{ state_attr('sensor.phone_modem', 'cid_number') }} "

  - alias: "Notify CallerID webui"
    triggers:
      - trigger: state
        entity_id: sensor.phone_modem
        to: "callerid"
    actions:
      - action: persistent_notification.create
        data:
          title: "Call from"
          message: "{{ state_attr('sensor.phone_modem', 'cid_time').strftime("%I:%M %p") }} {{ state_attr('sensor.phone_modem', 'cid_name') }}  {{ state_attr('sensor.phone_modem', 'cid_number') }} "

  - alias: "Say CallerID"
    triggers:
      - trigger: state
        entity_id: sensor.phone_modem
        to: "callerid"
    actions:
      - action: tts.google_say
        data:
          message: "Call from {{ state_attr('sensor.phone_modem', 'cid_name') }}"
```
