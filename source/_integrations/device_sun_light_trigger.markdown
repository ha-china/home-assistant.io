---
description: 使用 Home Assistant 自动化控制灯光的说明。
ha_release: pre 0.7
ha_domain: device_sun_light_trigger
related:
  - docs: /docs/configuration/
    title: 配置文件
---

Home Assistant 内置了一个名为 `device_sun_light_trigger` 的{% term integration %}，帮助你自动化控制灯光。该集成将会：

- 当太阳落山且家中有人时，逐渐调亮灯光
- 当太阳落山后有人回家时，打开灯光
- 当所有人都离开家时，关闭灯光

此集成需要启用 [sun](/home-assistant/integrations/sun/)、[device_tracker](/home-assistant/integrations/device_tracker/)、[person](/home-assistant/integrations/person/) 和 [light](/home-assistant/integrations/light/) 这些集成。

要启用此集成，请将以下几行添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_sun_light_trigger:
```

{% configuration %}
light_group:
  description: 指定需要打开的特定灯光或灯光组。
  required: false
  type: string
light_profile:
  description: 指定打开灯光时使用的灯光配置文件（light profile）。
  required: false
  default: relax
  type: string
device_group:
  description: 指定要追踪的组。该组可以包含 device_trackers 或 persons。
  required: false
  type: string
disable_turn_off:
  description: 禁止在所有人离开家时关闭灯光。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

完整的配置示例如下所示：

```yaml
# Example configuration.yaml entry
device_sun_light_trigger:
  light_group: group.living_room
  light_profile: relax
  device_group: group.my_devices
  disable_turn_off: true
```
