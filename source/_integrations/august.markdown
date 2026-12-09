---
description: 将您的 August 设备集成到 Home Assistant 的说明。
ha_release: 0.64
ha_domain: august
---

**August** {% term integration %}（集成）允许您将 [August](https://august.com/) 和部分 Yale Access 设备集成到 Home Assistant 中。

对于使用 [Yale Home](https://yalehome.com/global) 应用的设备，应改用 [Yale](/home-assistant/integrations/yale) 集成。

{% include integrations/config_flow.md %}

## 已知可正常工作的设备

| 设备                            | 是否需要 [Connect Bridge](https://august.com/products/august-connect/) 或门铃 |
| --------------------------------- | ------------------------------------|
| August Wi-Fi Smart Lock (Gen 4) | 否 |
| August Smart Lock Pro (Gen 3) | 是 |
| August Smart Lock (Gen 2) | 是 |
| August Smart Lock (Gen 1) | 否 |
| August Doorbell Cam (Gen 1, Gen2) | 否 |
| August View | 否 |
| Yale Assure Lock | 是 |
| Yale Assure Lock 2 | 是 |
| Yale Smart Safe | 是 |

上面未列出的其他设备尚未经过测试，可能无法按预期工作。

Home Assistant 目前支持以下设备类型：

- 门铃
- 二进制传感器
- 按钮
- 传感器
- 摄像头
- 锁

{% note %}
大多数设备需要 August Connect Bridge 或门铃才能连接到 Home Assistant。
{% endnote %}

## 电池电量报告的已知问题

August Wi-Fi Smart Lock (Gen 4) 使用与其他锁不同的电池技术（锂离子电池）。锁详情 API 报告的电池电量值在这些型号上经常被反馈为不正确。

其他 August 锁设计为使用 AA 碱性（不可充电）电池供电。在这些锁中使用可充电电池会导致电池电量报告不正确。

## 部分实体不支持推送更新

虽然大多数实体可以通过推送 API 更新，但 August/Yale 并未为某些数据提供推送 API，这意味着这些实体的更新速度会较慢：

- 门铃响铃传感器（仅限 Doorman 型号）
- 锁电池传感器
- 锁操作传感器

## 二进制传感器

如果您有 August 门铃，在启用 August 集成后，您应该会看到以下传感器：

- 门铃响铃传感器
- 门铃移动传感器
- 门铃在线传感器

如果您有带 DoorSense 的 August 智能锁，在启用 August 集成后，您应该会看到以下传感器：

- 门传感器

## 按钮

系统会创建按钮以将锁从深度睡眠中唤醒。如果您的锁没有报告状态，它可能处于深度睡眠中，可以使用该按钮将其唤醒。为了延长电池续航，锁不会自动从深度睡眠中唤醒。

## 事件

如果您有 August 门铃或带内置门铃的锁，在启用 August 集成后，您应该会看到以下事件实体：

- 门铃
- 移动

并非所有型号都配备移动传感器，对带内置门铃的锁的支持仅限于 Yale Doorman 型号 7 和 10。

## 摄像头

`august` 摄像头平台允许您在 Home Assistant 中查看 [August](https://august.com/) 设备的最新摄像头图像（由移动触发）。

## 传感器

如果您有带电池的 August 门铃，在启用 August 集成后，您应该会看到以下传感器：

- 门铃电池

如果您有 August 智能锁，在启用 August 集成后，您应该会看到以下传感器：

- 锁电池
- 锁操作

如果您有 August 键盘，在启用 August 集成后，您应该会看到以下传感器：

- 键盘电池

## 与 Yale Access 蓝牙集成

[Yale Access Bluetooth](/home-assistant/integrations/yalexs_ble) 集成可通过蓝牙对许多 Yale Access 锁以及部分使用相同系统的 August 锁进行本地控制。

对于支持 Yale Access 系统的锁，August 集成可以保持您的离线访问密钥为最新，以确保您可以通过蓝牙操作您的锁。要使离线密钥更新正常工作，必须满足以下要求：

- August 集成必须支持该锁。
- [Yale Access Bluetooth 集成](/home-assistant/integrations/yalexs_ble)必须支持该锁。
- 蓝牙集成必须处于活动状态且正常工作。
- 该锁必须可被 [Yale Access Bluetooth 集成](/home-assistant/integrations/yalexs_ble)发现。
- 使用 August 集成登录的账户必须拥有离线密钥。

### 离线密钥更新故障排除

- 如果您不知道哪个账户拥有离线密钥，请使用每个不同的 Owner 账户配置 August 集成，直到找到持有密钥的那个账户。您可能需要创建一个新的所有者账户并授予该账户对您锁的访问权限，以强制密钥与云服务同步。
- 确保锁在信号范围内且可被 [Yale Access Bluetooth 集成](/home-assistant/integrations/yalexs_ble)发现。

## 通过锁操作进行在场检测

使用锁操作传感器，您可以检测用户何时操作锁并且本人在场（而非远程操作）。下面的自动化示例（添加到 `automations.yaml` 中）将在 August 中名为“John Doe”的用户通过键盘（如果在场）、通过手机蓝牙或通过自动解锁来锁门或解锁门时触发。传感器的状态将是 August 返回的操作锁的一方的名称。


```yaml
- id: "1583706446906"
  alias: "joe_doe_front_door_operate"
  description: John Doe locks or unlocks the Front Door
  triggers:
  - trigger: state
    entity_id: sensor.front_door_operator
    to: "John Doe"
  conditions:
  - condition: template
    value_template: "{{ not state_attr('sensor.front_door_operator', 'remote') }}"
  actions:
  - action: camera.turn_off
    entity_id: camera.inside
    
```
