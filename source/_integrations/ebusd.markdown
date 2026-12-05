---
description: ebusd 集成可实现 eBUS 供暖系统与 Home Assistant 之间的集成。
ha_release: 0.88
ha_domain: ebusd
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[ebusd](https://github.com/john30/ebusd/) 守护进程（用于与 eBUS 供暖系统通信）与 Home Assistant 之间的集成。ebusd 集成使用 sensor 集成。

## 配置

通过将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件来启用 sensor。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
ebusd:
  host: 127.0.0.1
  circuit: "700"
```

{% configuration %}
host:
  description: 这是你的 ebus 守护进程的 IP 地址，例如 `127.0.0.1`。
  required: true
  type: string
circuit:
  description: 要监控的供暖回路名称，例如 '700'、'ehp' 或 'bai'。
  required: true
  type: string
port:
  description: 你的 ebus 守护进程使用的端口。
  type: integer
  required: false
  default: 8888
name:
  description: 显示此 ebusd 实例时使用的名称。
  type: string
  required: false
  default: ebusd
monitored_conditions:
  description: 要监控的条件列表。请注意，此处列出的并非所有 monitored_conditions 都能被你的回路支持。此集成将一组有限的键映射到回路特定的 ebusd 值。
  type: list
  required: false
  keys:
    ActualFlowTemperatureDesired:
      description: 供暖回路目标供水温度。
    MaxFlowTemperatureDesired:
      description: 供暖回路最高供水温度。
    MinFlowTemperatureDesired:
      description: 供暖回路最低供水温度。
    PumpStatus:
      description: 供暖回路泵状态。
    HCSummerTemperatureLimit:
      description: 供暖回路夏季温度限值。
    HolidayTemperature:
      description: 供暖回路假期温度。
    HWTemperature:
      description: 热水回路实际温度。
    HWTemperatureDesired:
      description: 热水回路目标温度。
    HWTimerMonday:
      description: 热水回路星期一定时器。
    HWTimerTuesday:
      description: 热水回路星期二定时器。
    HWTimerWednesday:
      description: 热水回路星期三定时器。
    HWTimerThursday:
      description: 热水回路星期四定时器。
    HWTimerFriday:
      description: 热水回路星期五定时器。
    HWTimerSaturday:
      description: 热水回路星期六定时器。
    HWTimerSunday:
      description: 热水回路星期日定时器。
    WaterPressure:
      description: 水压（bar）。
    Zone1RoomZoneMapping:
      description: 房间控制器分配区域 1。
    Zone1NightTemperature:
      description: 区域 1 的供暖回路目标夜间温度。
    Zone1DayTemperature:
      description: 区域 1 的供暖回路目标白天温度。
    Zone1HolidayTemperature:
      description: 区域 1 的供暖回路目标假期温度。
    Zone1RoomTemperature:
      description: 区域 1 的实际房间温度。
    Zone1ActualRoomTemperatureDesired:
      description: 区域 1 的目标实际房间温度。
    Zone1TimerMonday:
      description: 区域 1 的供暖回路星期一定时器。
    Zone1TimerTuesday:
      description: 区域 1 的供暖回路星期二定时器。
    Zone1TimerWednesday:
      description: 区域 1 的供暖回路星期三定时器。
    Zone1TimerThursday:
      description: 区域 1 的供暖回路星期四定时器。
    Zone1TimerFriday:
      description: 区域 1 的供暖回路星期五定时器。
    Zone1TimerSaturday:
      description: 区域 1 的供暖回路星期六定时器。
    Zone1TimerSunday:
      description: 区域 1 的供暖回路星期日定时器。
    Zone1OperativeMode:
      description: 供暖回路运行模式（开/关/白天/夜间）。
    ContinuosHeating:
      description: 持续供暖。
    PowerEnergyConsumptionLastMonth:
      description: 上个月的电能消耗。
    PowerEnergyConsumptionThisMonth:
      description: 当月的电能消耗。
    HotWaterTemperature:
      description: 热水回路温度。
    StorageTemperature:
      description: 锅炉温度。
    DesiredStorageTemperature:
      description: 目标锅炉温度。
    OutdoorsTemperature:
      description: 用于天气相关计算的温度。
    AverageIgnitionTime:
      description: 平均火焰点火时间（秒）。
    MaximumIgnitionTime:
      description: 最大火焰点火时间（秒）。
    MinimumIgnitionTime:
      description: 最小火焰点火时间（秒）。
    ReturnTemperature:
      description: 从水回路返回加热器的温度。
    DesiredFlowTemperature:
      description: 目标供热温度。
    FlowTemperature:
      description: 出水温度。
{% endconfiguration %}
