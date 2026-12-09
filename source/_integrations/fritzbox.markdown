---
description: 有关如何将 FRITZ! Smart Home（原 AVM FRITZ!DECT）组件集成到 Home Assistant 的说明。
ha_release: 0.68
ha_domain: fritzbox
---

适用于 Home Assistant 的 **FRITZ!SmartHome** {% term integration %} 集成允许您将 [FRITZ! Smart Home](https://fritz.com/en/collections/smart-home/)（_原 AVM FRITZ!DECT_）设备（如智能插座、温控器或百叶窗驱动器）集成进来，还可以触发所谓的智能家居模板（_包含针对同类智能家居设备的设置_）。

#### 已测试的设备

- FRITZ!Box 路由器
  - [FRITZ!Box 5590 Fiber][fritzbox_5590_fiber]
  - FRITZ!Box 6490 Cable
  - FRITZ!Box 6591 Cable
  - [FRITZ!Box 6690 Cable][fritzbox_6690_cable]
  - FRITZ!Box 7590
  - FRITZ!Box 7490
  - FRITZ!Box 7430
  - [FRITZ!Box 7590 AX][fritzbox_7590_ax]
  - [FRITZ!Box 7530 AX][fritzbox_7530_ax]
- [FRITZ!Smart Gateway][fritz_smart_gateway]
- FRITZ!SmartHome 设备
  - [FRITZ!Smart Energy 200][fritzdect_200]（_原 FRITZ!DECT 200_）
  - [FRITZ!Smart Energy 210][fritzdect_210]（_原 FRITZ!DECT 210_）
  - FRITZ!Smart Thermo 301（_原 FRITZ!DECT 301_）
  - [FRITZ!Smart Thermo 302][fritzdect_302]（_原 FRITZ!DECT 302_）
  - FRITZ!DECT 500
- 其他厂商的智能家居设备
  - Eurotronic Comet DECT
  - Magenta SmartHome LED E27 Color
  - Magenta SmartHome LED E27 warmwhite
  - [Homepilot RolloTron DECT 1213][rademacher_rollotron_dect_1213]（_原 Rademacher RolloTron DECT 1213_）

## 前提条件

在 [mesh](https://fritz.com/en/apps/knowledge-base/FRITZ-Box-7590/3329_Mesh-with-FRITZ/) 组网中，只应将具有 mesh master 角色的 FRITZ!Box 添加到 FRITZ!SmartHome 集成中。

### 用户名

建议创建一个单独的用户来将 Home Assistant 连接到您的 FRITZ!Box。要创建用户，请在 FRITZ!Box 中前往 **System** > **FRITZ!Box Users** > **Users** > **Add User**。请确保该用户拥有 **Smart Home** 权限。

{% note %}
如果您仍想使用预定义用户：从 FRITZ!OS 7.24 开始，如果您没有自行设置用户名，FRITZ!Box 会为管理员用户创建一个随机用户名。登录 FRITZ!Box 后，可在 **System** > **FRITZ!Box Users** > **Users** 中找到该用户名。该用户名以 `fritz` 开头，后跟四个随机数字。右侧的属性中会显示 `created automatically`。在 FRITZ!OS 7.24 之前，默认用户名为 `admin`。
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "您的 FRITZ!Box 的 URL。例如 `http://192.168.178.1`、`http://fritz.box` 或 `https://abcdef.myfritz.net:48317`。"
Username:
  description: "用于将 Home Assistant 连接到您的 FRITZ!Box 的用户名（_参见[用户名](#username)_）"
Password:
  description: "用于将 Home Assistant 连接到您的 FRITZ!Box 的用户密码（_参见[用户名](#username)_）"
Verify SSL:
  description: "使用 SSL 加密连接到您的 FRITZ!Box 时，是否验证 SSL 证书。"
{% endconfiguration_basic %}

## 数据获取与限制

由于 FRITZ!Box 的 API 不提供推送机制，此集成每 30 秒从 FRITZ!Box 轮询一次数据。因此，该集成无法支持基于事件的设备的主要功能，例如 [FRITZ!Smart Control 350][fritzdect_350] 门窗接触传感器或 [FRITZ!Smart Control 440][fritzdect_440] 按钮（_详情参见[其他设备](#other-devices)部分_）。

## 设备

### 灯泡

像 FRITZ!DECT 500 或 Magenta SmartHome LED E27 Color 这样的灯泡将作为 {% term light %} 实体集成。

{% note %}
FRITZ!DECT 500 灯泡仅支持 36 种颜色。当在 Home Assistant 中选择的颜色不受设备支持时，将激活一个接近的颜色。
{% endnote %}

### 智能插座

像 [FRITZ!Smart Energy 200][fritzdect_200] 或 [FRITZ!Smart Energy 210][fritzdect_210] 这样的智能插座将作为 {% term switch %} 实体集成。

此外，还会根据每个设备的功能为其创建额外的 {% term sensor %} 和 {% term "binary sensor" %} 实体：

- 通过 UI 锁定按钮
- 在设备上锁定按钮
- 电流
- 功耗
- 温度
- 总能耗
- 电压

### 例程

在 FRITZ!Box 智能家居配置菜单中自定义的[例程](https://fritz.com/en/apps/knowledge-base/FRITZ-Box-7590/3707_Creating-a-routine-for-smart-home-devices)将作为 {% term switch %} 实体集成。这些实体可以从 Home Assistant 中激活或停用。

### 百叶窗驱动器

像 [Homepilot RolloTron DECT 1213][rademacher_rollotron_dect_1213] 这样的百叶窗驱动器将作为 {% term cover %} 实体集成。

### 模板

在 FRITZ!Box 智能家居配置菜单中自定义的[模板](https://fritz.com/en/apps/knowledge-base/FRITZ-Box-7590/3708_Creating-a-template-and-scene-for-smart-home-devices)将作为 {% term button %} 实体集成，并且可以在 Home Assistant 中触发它们。

### 温控器

像 FRITZ!Smart Thermo 系列或 Eurotronic Comet DECT 这样的温控器将作为 {% term climate %} 实体集成。

此外，还会根据每个设备的功能为其创建额外的 {% term sensor %} 和 {% term "binary sensor" %} 实体，这些实体对于 {% term automations %} 和 {% term templates %} 非常有用：

- 电池
- 电池电量低
- 通过 UI 锁定按钮
- 在设备上锁定按钮
- 舒适温度
- 当前计划的预设
- 节能温度
- 假日模式
- 下次计划更改时间
- 下次计划预设
- 下次计划温度
- 检测到窗户打开
- 夏季模式
- 温度

### 其他设备

基于事件的设备，如移动侦测传感器、门窗接触传感器或按钮（_例如 [FRITZ!Smart Control 350][fritzdect_350] 或 [FRITZ!Smart Control 440][fritzdect_440]_），无法通过此集成进行控制或使用，但它们的传感器仍可以被集成。

这些 {% term sensor %} 和 {% term "binary sensor" %} 实体的可用性取决于所连接设备的功能和特性，可以是以下一项或多项：

- 电池
- 电池电量低
- 通过 UI 锁定按钮
- 在设备上锁定按钮
- 湿度
- 检测到窗户打开
- 温度

[fritzbox_5590_fiber]: https://fritz.com/en/products/fritz-box-5590-fiber-20002981
[fritzbox_6690_cable]: https://fritz.com/en/products/fritz-box-6690-cable-20002965
[fritzbox_7590_ax]: https://fritz.com/en/products/fritz-box-7590-ax-20002998
[fritzbox_7530_ax]: https://fritz.com/en/products/fritz-box-7530-ax-20002930
[fritzdect_200]: https://fritz.com/en/products/fritz-dect-200-20002572
[fritzdect_210]: https://fritz.com/en/products/fritz-dect-210-20002723
[fritzdect_302]: https://fritz.com/en/products/fritz-smart-thermo-302-20003120
[fritzdect_350]: https://fritz.com/en/products/fritz-dect-440-20002905
[fritzdect_440]: https://fritz.com/en/products/fritz-smart-control-350-20003119
[fritz_smart_gateway]: https://fritz.com/en/products/fritz-smart-gateway-20003012
[rademacher_rollotron_dect_1213]: https://www.rademacher.de/shop/rollladen-sonnenschutz/elektrischer-gurtwickler/rollotron-dect-1213

## 自动化示例

### 根据是否有人在家控制供暖

当 `zone.home` 中至少有一个人时，这将为 `climate.livingroom` 应用 **comfort**（舒适）预设；当该地理区域（zone）中没有人时，应用 **eco**（节能）预设。

```yaml
description: "Set comfort when at least one person is home, otherwise set eco."
mode: single
triggers:
  - trigger: state
    entity_id:
      - zone.home
conditions:
  - condition: not
    conditions:
      - condition: state
        entity_id: zone.home
        state:
          - unavailable
          - unknown
actions:
  - if:
      - condition: numeric_state
        entity_id: zone.home
        above: 0
    then:
      - action: climate.set_preset_mode
        target:
          entity_id: climate.livingroom
        data:
          preset_mode: comfort
    else:
      - action: climate.set_preset_mode
        target:
          entity_id: climate.livingroom
        data:
          preset_mode: eco
```

### 根据太阳状态控制灯光

这将在日落时打开 `light.outdoor`，并在日出时将其关闭。

```yaml
description: "Turn on the outdoor lights when the sun goes down."
mode: single
triggers:
  - trigger: state
    entity_id:
      - sun.sun
conditions:
  - condition: not
    conditions:
      - condition: state
        entity_id: sun.sun
        state:
          - unavailable
          - unknown
actions:
  - if:
      - condition: state
        entity_id: sun.sun
        state:
          - below_horizon
    then:
      - action: light.turn_on
        target:
          entity_id: light.outdoor
    else:
      - action: light.turn_off
        target:
          entity_id: light.outdoor
```

## 故障排除

无论如何，在报告问题时，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现时立即停止调试日志记录（_调试日志文件将自动开始下载_）。此外，_如果仍然可能_，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

{% include integrations/remove_device_service.md %}

如果您不再使用单独创建的 FRITZ!Box 用户，请在 FRITZ!Box 中的 **System** > **FRITZ!Box Users** > **Users** 下将其删除。
