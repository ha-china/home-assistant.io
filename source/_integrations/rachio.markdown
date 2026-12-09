---
description: 在 Home Assistant 中使用 Rachio 的说明。
ha_release: 0.73
ha_domain: rachio
---

**Rachio** {% term integration %} 集成允许您控制您的 [Rachio 灌溉系统](https://rachio.com/)。

目前 Home Assistant 支持以下设备类型：

- **二进制传感器（Binary sensor）** - 允许您查看 [Rachio 灌溉系统](https://rachio.com/) 的状态。
- [**开关（Switch）**](#switch)
- [**日历（Calendar）**](#calendar)

如果加载了 Rachio 集成，它们将被自动添加。

## 获取您的 Rachio API 密钥

1. 登录 [https://app.rach.io/](https://app.rach.io/)。
2. 前往 **Settings**（设置）。
3. 点击 **Get API Key**（获取 API 密钥）。
4. 从打开的对话框中复制 API 密钥。

{% important %}
为了让 Rachio 的开关和传感器能够更新，您的 Home Assistant 实例必须可以从互联网访问，无论是通过 Home Assistant Link 还是其他方式。更多信息请参阅[远程访问文档](/home-assistant/docs/configuration/remote/)。智能浇水定时器（smart hose timers）使用轮询，不需要设置外部访问。
{% endimportant %}

{% include integrations/config_flow.md %}

**节水建议：**<br>
设置好集成后，更改选项，将激活区域开关时运行的持续时间（以分钟为单位）设置为一个最大的保险值，以便在使用脚本控制区域时使用。如果您的脚本、Home Assistant 出现问题，或者您达到了 Rachio 每天 1700 次调用的 API 速率限制，控制器仍会在这段时间后关闭该区域。

</div>

### 智能浇水定时器

Rachio 智能浇水定时器目前无法接收实时更新。相反，它们依赖于轮询。因此，从计划或物理按钮启动的阀门的当前状态不会立即显示。当使用一个基站时，每 2 分钟进行一次轮询，每增加一个基站就增加一分钟，以保持在 API 速率限制之内。一个基站最多可以配对 4 个阀门。

## 开关

`rachio` 开关平台允许您打开和关闭连接到 [Rachio 灌溉系统](https://rachio.com/) 的区域、阀门和计划。

配置完成后，将为所提供账户中每个控制器上启用的每个区域添加一个开关，为每个智能浇水定时器阀门添加一个开关，以及为控制器上的每个计划添加一个用于启动或停止的开关。还会有一个开关用于切换每个控制器的待机模式，以及一个用于在设备上激活 24 小时降雨延迟的开关。

## 日历

将为账户中的每个智能浇水定时器基站添加一个 {% term calendar %} 实体，它将显示所有已启用计划的过去和未来事件。可以从日历中删除即将到来的事件，这将触发跳过该事件。

{% include integrations/actions.md %}

## 示例

在本节中，您可以找到一些如何使用此开关的实际示例。

### `groups.yaml` 示例

```yaml
irrigation:
  name: Irrigation
  icon: mdi:water-pump
  view: true
  entities:
  - group.zones_front
  - group.zones_back
  - switch.side_yard
  - switch.every_day_6am

zones_front:
  name: Front Yard
  view: false
  entities:
  - switch.front_bushes
  - switch.front_yard

zones_back:
  name: Back Yard
  view: false
  entities:
  - switch.back_garden
  - switch.back_porch
```
