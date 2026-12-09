---
description: 将 Nanoleaf Panels 集成到 Home Assistant 的说明。
ha_release: 0.67
ha_domain: nanoleaf
---

**Nanoleaf** {% term integration %} 集成允许您控制和监测 Nanoleaf Light Panels、Canvas、Shapes、Elements、Lines 和 Essentials 灯具。不支持 Nanoleaf Remote。

Nanoleaf Essentials 灯具不会向 Home Assistant 发送状态变化，因此在 Home Assistant 之外（例如在 Nanoleaf 应用中）所做的更改可能需要长达一分钟才能显示出来。也可以通过 [HomeKit Controller](/home-assistant/integrations/homekit_controller/) 集成，使用 Thread 和蓝牙控制 Nanoleaf Essentials 灯具。

{% include integrations/config_flow.md %}

## 过渡和亮度

在动作（action）中使用过渡效果时（例如 `light.turn_on`），过渡仅应用于亮度，不适用于颜色。当动作设置了过渡但未包含亮度时，灯具将自动过渡到 100% 亮度。

## 屏幕镜像模式

对于 Nanoleaf 4D，屏幕镜像模式（1D、2D、3D 和 4D）可作为灯实体的效果使用。选择其中之一即可激活该模式，当前激活的模式会显示为当前效果。

## 触摸手势

支持触摸的设备会提供一个**触摸手势**（Touch gesture）事件实体。您可以在自动化中使用它来响应单击、双击、上滑、下滑、左滑或右滑。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
