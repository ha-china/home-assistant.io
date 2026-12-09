---
description: 将 Osram Lightify 集成到 Home Assistant 的说明。
ha_release: 0.21
ha_domain: osramlightify
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Osramlightify** {% term integration %} 允许您将 [Osram Lightify](https://www.osram.com/cb/lightify/index.jsp) 集成到 Home Assistant 中。

要启用该 {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
light:
  - platform: osramlightify
    host: IP_ADDRESS
```

{% configuration %}
host:
  description: "Osram Lightify 网桥的 IP 地址，例如 `192.168.1.50`。"
  required: true
  type: string
allow_lightify_nodes:
  description: (true/false) 如果为 `true` 则导入单个灯具，如果为 `false` 则跳过它们。
  required: false
  default: true
  type: boolean
allow_lightify_sensors:
  description: (true/false) 如果为 `true` 则导入门窗和运动传感器，如果为 `false` 则跳过它们。仅在 `allow_lightify_nodes` 为 `true` 时生效。
  required: false
  default: true
  type: boolean
allow_lightify_switches:
  description: (true/false) 如果为 `true` 则导入开关，如果为 `false` 则跳过它们。仅在 `allow_lightify_nodes` 为 `true` 时生效。
  required: false
  default: true
  type: boolean
allow_lightify_groups:
  description: (true/false) 如果为 `true` 则导入分组，如果为 `false` 则跳过它们。
  required: false
  default: true
  type: boolean
interval_lightify_status:
  description: 查询灯具状态（包括单个灯具和分组）之间的最小间隔（秒）。
  required: false
  default: 5
  type: integer
interval_lightify_conf:
  description: 查询分组和场景配置之间的最小间隔（秒）。
  required: false
  default: 3600
  type: integer
{% endconfiguration %}

目前 Osram Lightify 的开关和传感器功能还不多。
开箱即用时，您唯一能做的就是跟踪它们是否可用。
此外，传感器会以 `sensor_values` 属性的形式公开一组原始值，如果您知道这些特定值对您的传感器意味着什么，
就可以在自动化中使用它们。

建议将 [scan_interval](/home-assistant/docs/configuration/platform_options/#scan-interval)
（默认为 30 秒）设置为小于或等于 `interval_lightify_status`，否则后者将无法按预期工作。
较短的 `scan_interval` 可以提高单个灯具与分组之间的同步速度。
例如，如果您打开一个分组，其所有灯具可能会立即更新为 `on` 状态，而无需查询网桥。

更新所有灯具状态实际上只需要向网桥发送一次查询。

如果某个分组关联了场景，这些场景将作为灯光效果导入，并显示在 UI 的 `Effect`
下拉菜单中。您可以通过点击下拉菜单中的选项或调用
`light.turn_on` 动作来应用场景：

```yaml
  - action: light.turn_on
    target:
      entity_id: light.bedroom
    data:
      effect: Romance
```
