---
description: 设置 Universal Powerline Bus 集成的说明。
ha_release: '0.110'
ha_domain: upb
---

**Universal Powerline Bus (UPB)** {% term integration %}（集成）允许 Home Assistant 连接到 Universal Powerline Bus 电力线接口模块（UPB PIM），以获取 UPB 设备和 UPB 链路的状态并进行控制。UPB PIM 可以通过串口或 TCP 连接。该集成实现了以下平台：

- 灯光
- 场景

## 前提条件

UPB 集成需要从 `UPStart` UPB 配置程序导出文件。要创建导出文件，请在 `UPStart` 中点击左上角的 UPB 按钮，然后选择 **Export to File**。这将创建一个扩展名为 `.upe` 的文件。该文件必须放置在 Home Assistant 安装的配置目录中。

{% include integrations/config_flow.md %}

## 设备配置

使用 UPStart，将每个 UPB 调光开关配置为在手动操作时报告其状态。如果省略此步骤，手动更改调光开关的状态（开/关/亮度）将*不会*报告给 Home Assistant。

## 事件

每当 UPB 链路发生以下情况时，都会生成一个事件：

- 被激活
- 被停用
- 变更到新级别
- 渐变开始
- 渐变停止
- 闪烁开始

该事件为 `upb.scene_changed`。

`event_data` 包含以下内容：

- `command`：`activated`、`blink`、`deactivated`、`fade_started`、
  `fade_stopped` 或 `goto` 之一。
- `address`：报告事件的链路地址。`address`
  由 UPB 网络号和 UPB 链路号组成。
  例如，对于 UPB 网络号 42 和 UPB 链路号 24，
  `address` 将为 42_24。
- `brightness_pct`：以百分比表示的亮度级别。如果亮度为默认级别或不适用于该链路变更，则 `brightness_pct` 报告为 -1。
- `rate`：链路过渡到新级别的速率。默认过渡速率时 `rate` 为 -1。

{% include integrations/actions.md %}

除了这些动作之外，UPB 灯光和场景还支持 Home Assistant [Light](/home-assistant/integrations/light/) 和 [Scene](/home-assistant/integrations/scene/) 集成提供的标准动作。

## 速率过渡时间

所有接受 `transition` 或 `rate` 参数以更改亮度级别的标准动作和 UPB 动作都使用以秒为单位的时间。UPB 系统仅提供一组离散的过渡时间，因此请求的时间会根据下面的列表四舍五入到最接近的支持值。此舍入不适用于闪烁速率，仅适用于亮度过渡时间。

- 最多 0.4 秒：0 秒
- 0.4 至 1.2 秒：0.8 秒
- 1.2 至 2.45 秒：1.6 秒
- 2.45 至 4.15 秒：3.3 秒
- 4.15 至 5.8 秒：5 秒
- 5.8 至 8.3 秒：6.6 秒
- 8.3 至 15 秒：10 秒
- 15 至 25 秒：20 秒
- 25 至 45 秒：30 秒
- 45 至 90 秒：60 秒
- 1.5 至 3.5 分钟：2 分钟
- 3.5 至 7.5 分钟：5 分钟
- 7.5 至 12.5 分钟：10 分钟
- 12.5 至 22.5 分钟：15 分钟
- 22.5 至 45 分钟：30 分钟
- 45 分钟或更长：1 小时

## 示例

```yaml
#automation:

- alias: "Specific scene activated"
  description: "Trigger when scene 9 on network 42 is activated"
  triggers:
    - trigger: event
      event_type: upb.scene_changed
      event_data:
        command: activated
        address: "42_9"
  actions:
    - action: persistent_notification.create
      data:
        title: "Scene Activated"
        message: >
          Activated scene 9 on network 42: {{trigger.event.data.command}}, {{trigger.event.data.address}}

```

```yaml
#script:
 
all_lights_on:
  alias: "All Lights On"
  description: "Activate two UPB scenes named interior_lights and exterior_lights"
  sequence:
    - action: scene.turn_on
      target:
        entity_id: 
          - scene.interior_lights
          - scene.exterior_lights

all_lights_off:
  alias: "All Lights Off"
  description: "Deactivate two UPB scenes named interior_lights and exterior_lights"
  sequence:
    - action: upb.link_deactivate
      target:
        entity_id: 
          - scene.interior_lights
          - scene.exterior_lights

kitchen_fade_on:
  alias: "Kitchen Fade to On"
  description: "Turn on kitchen light to 75% over a period of 10 seconds"
  sequence:
    - action: upb.light_fade_start
      target:
        entity_id: light.kitchen
      data:
        brightness_pct: 75
        rate: 10
```

## 注意事项

- UPB 设备并不总是报告其当前状态。例如，如果您调用 `upb.light_fade_start`，然后在几秒钟后调用 `upb.light_fade_stop`，所选的 UPB 设备将不会报告其新的亮度级别。但是，如果您随后调用 `homeassistant.update_entity`，它将使 UPB 设备向 Home Assistant 报告其当前状态。
- 使用 UpStart 对 UPB 配置所做的更改必须重新导出。导出的 UPE 文件在 Home Assistant `config` 目录中必须具有相同的文件名。

## 调试

调试日志通常是解决问题所必需的。要启用 UPB 调试日志，请在 Home Assistant `config` 目录中的 {% term "`configuration.yaml`" %} 文件中添加以下内容：

```yaml
logger:
  logs:
    upb_lib: debug
    homeassistant.components.upb: debug
```

更新配置文件后，重启 Home Assistant。调试日志将位于 `config` 目录中的 `homeassistant.log` 文件中。
