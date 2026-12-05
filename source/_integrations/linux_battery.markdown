---
description: 将 Linux 电池信息集成到 Home Assistant 的说明。
ha_release: 0.28
ha_domain: linux_battery
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Linux Battery** {% term integration %} 集成使用本地 Linux 系统中存储在 `/sys/class/power_supply/` 的信息来显示电池当前状态的详细信息。

要在您的安装中设置电池传感器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: linux_battery
```

{% configuration %}
name:
  description: 用于前端的友好名称。
  required: false
  default: Battery
  type: string
battery:
  description: 电池的编号。
  required: false
  default: 1
  type: integer
system:
  description: "本地系统类型。支持 `linux` 和 `android`。"
  required: false
  default: "`linux`"
  type: string
{% endconfiguration %}
