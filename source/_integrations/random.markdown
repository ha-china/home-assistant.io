---
description: 关于如何将随机数集成到 Home Assistant 的说明。
ha_release: 0.32
ha_domain: random
---

**Random（辅助元素）**{% term integration %} 集成可创建随机值或随机状态。当您想测试自动化规则或运行交互式演示时，这非常有用。每次轮询时它都会生成一个新状态。

## 配置

创建随机辅助元素的首选方式是通过用户界面。

1. 前往 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}，然后选择 **Create helper**。
2. 选择 **{% my config_flow_start domain=page.ha_domain title=page.title %}**。
3. 选择 **Random binary sensor** 以创建随机状态，或选择 **Random sensor** 以创建随机值。

## 二进制传感器
随机二进制传感器会创建随机状态（`true`、1、`on` 或 `false`、0、`off`）。

### YAML 配置
要创建随机二进制传感器，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: random
```

{% configuration %}
name:
  description: 在前端使用的名称。
  required: false
  type: string
  default: Random binary sensor
{% endconfiguration %}

## 传感器
随机传感器从给定范围内创建随机传感器值（整数）。返回的值呈[离散均匀分布](https://en.wikipedia.org/wiki/Discrete_uniform_distribution)，也就是说，所配置范围内的每个整数值被抽取的概率均等。

### YAML 配置
要创建随机传感器，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: random
```

{% configuration %}
name:
  description: 在前端使用的名称。
  required: false
  type: string
  default: Random sensor
minimum:
  description: 数值的下限。
  required: false
  type: string
  default: 0
maximum:
  description: 数值的上限。
  required: false
  type: integer
  default: 20
unit_of_measurement:
  description: 定义传感器的测量单位（如有）。
  required: false
  type: string
{% endconfiguration %}

## 故障排除

### 用户界面中缺少 Random 辅助元素选项

#### 症状

当您前往 **{% my helpers title="Settings > Devices & services > Helpers" %}** 添加辅助元素时，列表中没有 **Random** 选项。

#### 说明

随机辅助元素通过 [`default_config:`](/home-assistant/integrations/default_config/) 提供，它默认包含在您的 {% term "`configuration.yaml`" %} 中。如果您移除了 `default_config:`，该选项将不再可用。

#### 解决方法

1. 将 `random:` 添加到您的 {% term "`configuration.yaml`" %} 中。
2. 重启 Home Assistant。
3. 重启后，从用户界面创建您的随机辅助元素。
