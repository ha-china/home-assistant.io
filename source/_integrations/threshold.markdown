---
description: 将阈值二进制传感器集成到 Home Assistant 的说明。
ha_release: 0.34
ha_domain: threshold
---

**Threshold** {% term integration %}（集成）会观察另一个传感器的状态。如果数值低于或高于给定的阈值，阈值传感器的状态就会改变。如果同时给出了上限和下限，它还支持一个范围。

如果传感器配置为没有滞后（hysteresis），并且传感器数值等于阈值，则传感器会被关闭，因为相对于阈值它既不高于也不低于。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Name:
  description: 传感器应使用的名称。之后可以再次更改。
Input sensor:
  description: 提供数值读数以应用阈值的实体。
Hysteresis:
  description: 观察到的数值必须与阈值相距的距离，状态才会改变。
Lower limit:
  description: 观察到的数值所比较的下限阈值。
Upper limit:
  description: 观察到的数值所比较的上限阈值。
{% endconfiguration_basic %}

## YAML configuration

或者，也可以通过 YAML 手动配置和设置此集成。要在你的安装中启用 Integration 传感器，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: threshold
    entity_id: sensor.random
    lower: 20
```

{% configuration %}
entity_id:
  description: "要监控的实体。仅支持[传感器](/home-assistant/integrations/sensor/)。"
  required: true
  type: string
device_class:
  description: 设置[设备类别](/home-assistant/integrations/binary_sensor/#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: string
lower:
  description: 观察到的数值所比较的下限阈值。
  required: false
  type: float
upper:
  description: 观察到的数值所比较的上限阈值。
  required: false
  type: float
hysteresis:
  description: 观察到的数值必须与阈值相距的距离，状态才会改变。
  required: false
  type: float
  default: 0.0
name:
  description:  在前端使用的传感器名称。
  required: false
  type: string
  default: Threshold
{% endconfiguration %}

## 状态变化行为矩阵

### 传感器数值上升

| 设置          | 打开条件                | 关闭条件                |
| ------------- | ----------------------- | ----------------------- |
| 仅上限        | sensor > (upper + hyst) | 从不                    |
| 仅下限        | 从不                    | sensor > (lower + hyst) |
| 上限和下限    | sensor > (lower + hyst) | sensor > (upper + hyst) |

### 传感器数值下降

| 设置          | 打开条件                | 关闭条件                |
| ------------- | ----------------------- | ----------------------- |
| 仅上限        | 从不                    | sensor < (upper - hyst) |
| 仅下限        | sensor < (lower - hyst) | 从不                    |
| 上限和下限    | sensor < (upper - hyst) | sensor < (lower - hyst) |

## 示例

### 温度是上升还是下降

在此用例中，可以使用滞后参数来避免温度曲线在最大值或最小值附近频繁的状态变化。在此用例中我们还需要使用[导数传感器](/home-assistant/integrations/derivative/)：

```yaml
sensor:  
  - platform: derivative # will be positive for rising temperatures and negative for falling temperatures
    source: sensor.temperature
    unit_time: min
    name: temperature derivative
    time_window: 00:05:00
binary_sensor:
  - platform: threshold # will switch state not at 0°C/min but
                        # will switch on when value rises above 0.1°C/min
                        # will switch off when value sinks below -0.1°C/min
    entity_id: sensor.temperature_derivative
    upper: 0
    hysteresis: 0.1 # sensor 
    name: temperature rising
```
