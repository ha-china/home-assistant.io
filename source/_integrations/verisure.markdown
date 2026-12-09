---
description: 在 Home Assistant 中设置 Verisure 设备的说明。
ha_release: pre 0.7
ha_domain: verisure
---

Home Assistant 支持集成你的 [Verisure](https://www.verisure.com/) 设备。

目前 Home Assistant 支持以下设备类型：

- 报警主机
- 摄像头
- 开关（智能插座）
- 传感器（温度计和湿度计）
- 锁
- 二进制传感器（门窗）

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

## 报警控制面板

Verisure 报警控制面板平台允许你控制你的 [Verisure](https://www.verisure.com/) 报警主机。

前提是你已经按照上面的说明设置好了你的 Verisure 主机。

`changed_by` 属性使你能够在[自动化](/home-assistant/getting-started/automation/)中根据布防/撤防报警的人执行不同的动作。

```yaml
automation:
  - alias: "Alarm status changed"
    triggers:
      - trigger: state
        entity_id: alarm_control_panel.alarm_1
    actions:
      - action: notify.notify
        data:
          message: >
            Alarm changed from {{ trigger.from_state.state }}
            to {{ trigger.to_state.state }}
            by {{ trigger.to_state.attributes.changed_by }}
```

{% include integrations/actions.md %}

## 二进制传感器

- 以太网状态

## 锁

| method 状态属性 | 描述 |
| ------- | ----------- |
| thumb | 锁通过室内拇指开关上锁/解锁 |
| star | 锁通过室外星号按钮上锁 |
| code | 锁通过室外密码解锁 |
| auto | 锁由 Verisure 规则自动上锁/解锁 |
| remote | 锁由 Verisure 应用自动上锁/解锁 |

## 限制和已知问题

一些用户反馈该集成目前在以下国家/地区无法使用：

- 法国
- 爱尔兰
- 意大利
- 西班牙

## 故障排除

如果你收到类似 *"The code for lock.XXX doesn't match pattern `^\d{0}$`."* 的错误信息，请确保你的密码位数与[配置选项](#options)中定义的位数一致。
