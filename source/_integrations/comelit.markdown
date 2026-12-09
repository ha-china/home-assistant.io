---
description: 关于如何将 Comelit SimpleHome 智能家居设备集成到 Home Assistant 的说明。
ha_release: '2023.9'
ha_domain: comelit
---

**Comelit SimpleHome** {% term integration "integration 集成" %} 允许您控制您的 [Comelit 智能家居设备](https://comelitgroup.it/installatore/offerta/home-building-automation/)。

该集成提供已连接设备的信息，并支持控制报警系统。

## 支持的设备

Home Assistant 支持以下设备：

- **Comelit Serial Bridge**
- **Comelit VEDO System**

{% include integrations/config_flow.md %}

{% configuration_basic %}
  host:
    description: Comelit SmartHome 设备的 IP 地址。
  port:
    description: Comelit SmartHome 设备的 TCP 端口。默认端口为 80（HTTP 标准端口）。
  pin:
    description: Comelit SmartHome 设备的 PIN 码。
  type:
    description: Comelit SmartHome 设备的类型。
    keys:
      bridge:
        description: Comelit Serial Bridge。
      vedo:
        description: Comelit VEDO System。
{% endconfiguration_basic %}

## 配置选项

{% include integrations/option_flow.md %}

设备不会报告卷帘（cover）完全打开或关闭所需的时间，因此 Home Assistant 会根据其开始移动后经过的时间来估算其位置。您可以为每个卷帘单独设置此运行时间，因为它取决于卷帘的类型，例如，窗户比门高的卷帘门开合得更快。

1. 选择您要配置的卷帘。
2. 输入卷帘完全打开或关闭所需的预计时间。
3. 选择 **提交** 以保存更改。

{% configuration_basic %}
Cover:
  description: 要设置运行时间的卷帘 {% term entity "entity 实体" %}。
Travel time:
  description: 卷帘完全打开或关闭所需的预计时间（以秒为单位）。请输入 1 到 120 秒之间的值。默认为 25 秒。
{% endconfiguration_basic %}

## 示例

### 自动化：离开家时启动报警

```yaml
automation:
- alias: "Arm alarm away"
  id: "arm_alarm_away"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  actions:
    - action: alarm_control_panel.alarm_arm_away
      target:
        entity_id: alarm_control_panel.home
      data:
        code: "12345"
```

### 自动化：日落时如果不在家则关闭卷帘

```yaml
automation:
- alias: Close covers at sunset
  id: "covers_close_sunset"
  trigger:
   - trigger: sun.sunset
  condition:
    conditions:
      - alias: "condition alias (not home)"
        condition: zone.occupancy_is_not_detected
        options:
          zone: zone.home
  actions:
    entity_id:
      - cover.group_home_covers
    action: cover.close_cover
```

## 数据更新

此集成默认每 5 秒 {% term polling "polling 轮询" %} 一次设备数据。

## 支持的功能

**Comelit SimpleHome** {% term integration "integration 集成" %} 提供以下实体：

### Comelit Serial Bridge

- 空调（Climate）
- 卷帘（Cover）- 打开、关闭、停止和设置位置
- 除湿器
- 加湿器
- 灯
- 传感器 - 功耗
- 开关 - 灌溉和插座（其他）

### Comelit VEDO System

- 报警控制面板 - 按区域
- 二进制传感器 - 按防区存在检测
- 传感器 - 按防区状态

## 故障排除

### 无法设置设备

#### 症状：“无法连接”

在尝试设置集成时，表单显示“无法连接”消息。

##### 描述

这意味着指定的 IP 地址或端口有误。

##### 解决方法

要解决此问题，请在网页浏览器中访问设备的 IP 地址和端口进行验证。

### 无法更新数据

#### 症状：设备存储错误

在刷新数据期间，设备可能无法提供预期的数据，并记录上述错误。
在大多数情况下，设备的 Web 界面会显示部分或全部页面为空白。

##### 描述

这通常表明 SD 卡出现故障，无法再可靠地读取。
最常受影响的文件之一是 `DATA\BPAGES.BIN`。

##### 解决方法

要解决此问题，请更换 SD 卡。
如果没有可用的备份，请使用 [Comelit SimpleProg](https://pro.comelitgroup.com/it-it/downloads/domotica/software-3/simpleprog) 恢复配置和固件。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
