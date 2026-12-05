---
description: 将季节（season）传感器添加到 Home Assistant 的说明。
ha_release: 0.53
ha_domain: season
---

**Season**（季节）{% term integration %} 提供一个传感器，根据您配置的家庭位置报告当前季节（春季、夏季、秋季或冬季）。

此集成的用例包括：

- 根据当前季节调整供暖或制冷计划。
- 全年调整灌溉的时长或频率。
- 在季节变化时开启或关闭季节性自动化。
- 为夏夜和冬夜设置不同的默认灯光场景。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Type of season definition:
  description: "选择季节的确定方式。"
{% endconfiguration_basic %}

您可以在两种类型之间进行选择：

- **天文季节（Astronomical）**：季节基于实际的至日和分日，根据地球相对于太阳的位置计算。在北半球，春季大约在 3 月 20 日开始。
- **气象季节（Meteorological）**：季节基于固定的日历月份。在北半球，春季从 3 月 1 日开始。

您可以设置该集成两次，以便同时使用这两种类型。

有关两者区别的更多信息，请参阅 NOAA 的 [Meteorological versus astronomical seasons](https://www.ncei.noaa.gov/news/meteorological-versus-astronomical-seasons)。

## 支持的功能

### 传感器

- **Season（季节）**
  - **描述**：当前季节。
  - **设备类别**：枚举（Enum）。
  - **可能的状态**：`spring`、`summer`、`autumn`、`winter`。

该传感器会根据在 {% my general title="**Settings** > **System** > **General**" %} 下配置的纬度自动确定您所在的半球：

- **北半球**（纬度大于 0）：春季、夏季、秋季、冬季遵循标准的北半球日期。
- **南半球**（纬度小于 0）：季节互换。例如，当北半球是夏季时，传感器报告冬季。
- **赤道**（纬度正好为 0）：传感器不报告季节，因为赤道没有传统的四季。

## 示例

### 仅在特定季节运行自动化

您可以将季节传感器用作条件，将自动化限制在特定季节运行。例如，仅在冬季运行供暖自动化：

```yaml
conditions:
  - condition: state
    entity_id: sensor.season
    state: winter
```

### 在季节变化时触发自动化

您可以在季节变化时触发自动化，例如调整恒温器计划或开启/关闭季节性自动化：

```yaml
triggers:
  - trigger: state
    entity_id: sensor.season
```

### 根据当前季节调整行为

您可以使用 `choose` 根据季节改变自动化的行为。例如，设置不同的默认温度：

```yaml
actions:
  - choose:
      - conditions:
          - condition: state
            entity_id: sensor.season
            state: winter
        sequence:
          - action: climate.set_temperature
            target:
              entity_id: climate.living_room
            data:
              temperature: 21
      - conditions:
          - condition: state
            entity_id: sensor.season
            state: summer
        sequence:
          - action: climate.set_temperature
            target:
              entity_id: climate.living_room
            data:
              temperature: 25
```

## 数据更新

传感器按固定的轮询间隔更新其值。由于季节变化不频繁，只有在过渡日期前后的更新才有意义。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
