---
description: 将 Netdata 集成到 Home Assistant 中的说明。
ha_release: 0.35
ha_domain: netdata
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Netdata** {% term integration %} 集成允许您显示由 [Netdata](https://www.netdata.cloud/) 收集的信息。

## 前提条件

需要一个正在运行的 Netdata 实例，并且可以从您的 Home Assistant 实例访问它。有关设置 Netdata 的更多信息，请[查看其文档](https://learn.netdata.cloud/docs/)。

## 设置

获取配置传感器所需的详细信息有点棘手，因为 Netdata 对所需的 `element:` 值使用了不同的名称。要获取 `data_group:` 的值，请使用 Netdata 的网页界面。`1.` 标记的是 `data_group:` 的名称。`2.` 是要在 Home Assistant 中显示的元素名称。显示的名称可能与指标可用的名称不同。

<p class='img'>
  <img src='/home-assistant/images/integrations/netdata/details.png' />
</p>

要检查 `element:` 名称是否与 Netdata 前端中的名称匹配，请使用 `curl` 并带上您的 Netdata 实例的 IP 地址、端口以及 `data_group`：

```bash
$ curl -X GET "http://[Netdata_Instance]:19999/api/v1/data?chart=[data_group]&points=2&options=jsonwrap"
{
   "api": 1,
   "id": "system.ipv4",
   "name": "system.ipv4",
[...]
   "dimension_names": ["received", "sent"],
   "dimension_ids": ["InOctets", "OutOctets"],
[...]
```

- `dimension_names`：前端中显示的名称。
- `dimension_ids`：用于 `element` 的名称。

或者，您也可以在浏览器中访问内置的 Netdata API `http://[Netdata_Instance]:19999/api/v1/allmetrics?format=json`，并搜索在 Netdata 前端中识别出的 `data_group`。在下面的 JSON 示例中，数据组是 "system.load"。

```json
	"system.load": {
		"name":"system.load",
		"context":"system.load",
		"units":"load",
		"last_updated": 1558446920,
		"dimensions": {
			"load1": {
				"name": "load1",
				"value": 0.1250000
			},
			"load5": {
				"name": "load5",
				"value": 0.1290000
			},
			"load15": {
				"name": "load15",
				"value": 0.1430000
			}
		}
	},
```

一旦从 JSON 中识别出 `data_group` "system.load" 和 `element` "load15"，就可以在您的 {% term "`configuration.yaml`" %} 文件中进行配置了。
{% include integrations/restart_ha_after_config_inclusion.md %}

## 配置

将以下内容添加到您的 {% term "`configuration.yaml`" %} 中。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: netdata
    resources:    
      load:
        data_group: system.load
        element: load15
```

{% configuration %}
host:
  description: Netdata 实例的 IP 地址或主机名。
  required: false
  type: string
  default: localhost
port:
  description: Netdata 实例运行的端口。
  required: false
  type: integer
  default: 19999
name:
  description: 被监控的 Netdata 实例的名称。
  required: false
  type: string
  default: Netdata
resources:
  description: 要监控的详细信息列表。
  required: true
  type: map
  keys:
    name:
      description: 在前端中用于该传感器的名称。
      required: true
      type: string
      keys:
        data_group:
          description: "要监控的数据组的名称，例如 `system.cpu`。"
          required: true
          type: string
        element:
          description: 要监控的组中的元素。
          required: true
          type: string
        icon:
          description: 传感器使用的图标。
          required: false
          type: icon
          default: "mdi:desktop-classic"
        invert:
          description: 反转传感器的值。
          required: false
          type: boolean
          default: false
{% endconfiguration %}

### 完整示例

```yaml
# Example configuration.yaml entry
sensor:
  - platform: netdata
    host: "192.168.1.2"
    port: "19999"
    name: SomeHostName
    resources: 
      system_load:
        data_group: system.load 
        element: load15
      core0_freq:
        data_group: "cpu.cpufreq"
        element: "cpu0"
        icon: mdi:chip
```
