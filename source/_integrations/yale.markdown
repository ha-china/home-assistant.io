---
description: 将您的 Yale 设备集成到 Home Assistant 的说明。
ha_release: 2024.9
ha_domain: yale
---

**Yale** {% term integration %} 允许您将 [Yale](https://www.assaabloy.com/vn/en/solutions/products/yale) 设备集成到 Home Assistant 中。

用于验证该集成的登录凭据与 Yale Home 应用中使用的凭据相同。

{% include integrations/config_flow.md %}

## 已知可正常工作的设备

| 设备                            | 是否需要 [Connect Bridge](https://www.yalehome.com/vn/en/products/yale-smart-door-lock/smart-accessories/yale-connect-wi-fi-bridge) 或门铃 |
| --------------------------------- | ------------------------------------|
| Yale Assure Lock | 是 |
| Yale Conexis L1 | 是 |
| Yale Conexis L2 | 是 |
| Yale Doorman L3 | 是 |
| Yale Linus | 是 |
| Yale Linus L2 | 否 |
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
大多数设备需要 Yale Connect Bridge 或门铃才能连接到 Home Assistant。
{% endnote %}

## 部分实体不支持推送更新

虽然大多数实体可以通过推送 API 更新，但 Yale/Yale 并未为某些数据提供推送 API，这意味着这些实体的更新速度会较慢：

- 门铃响铃传感器（仅限 Doorman 型号）
- 锁电池传感器
- 锁操作传感器

## 二进制传感器

如果您有 Yale 门铃，启用 Yale 集成后，您应该会看到以下传感器：

- 门铃响铃传感器
- 门铃运动传感器
- 门铃在线传感器

如果您有带 DoorSense 的 Yale 智能锁，启用 Yale 集成后，您应该会看到以下传感器：

- 门传感器

## 按钮

创建按钮是为了将锁从深度睡眠中唤醒。如果您的锁没有报告状态，它可能处于深度睡眠状态，可以使用该按钮将其唤醒。为了延长电池续航，锁不会自动从深度睡眠中唤醒。

## 事件

如果您有 Yale 门铃或带有内置门铃的锁，启用 Yale 集成后，您应该会看到以下事件实体：

- 门铃
- 运动

并非所有型号都包含运动传感器，并且对带内置门铃的锁的支持仅限于 Yale Doorman 7 型和 10 型。

## 摄像头

`yale` 摄像头平台允许您在 Home Assistant 中查看 [Yale](https://yalehome.com/) 设备的最新摄像头图像（由运动触发）。

## 传感器

如果您有带电池的 Yale 门铃，启用 Yale 集成后，您应该会看到以下传感器：

- 门铃电池

如果您有 Yale 智能锁，启用 Yale 集成后，您应该会看到以下传感器：

- 锁电池
- 锁操作

如果您有 Yale 键盘，启用 Yale 集成后，您应该会看到以下传感器：

- 键盘电池

## 与 Yale Access Bluetooth 集成

继 Yale 的母公司 Assa Abloy 于 2017 年收购 Yale 之后，大多数较新的设备都使用 Yale Home 品牌。

[Yale Access Bluetooth](/home-assistant/integrations/yalexs_ble) 集成可通过蓝牙对许多使用相同系统的 Yale Home 锁进行本地控制。

对于支持 Yale Access 系统的锁，Yale 集成可以保持您的离线访问密钥为最新，以确保您可以通过蓝牙操作您的锁。要使离线密钥更新正常工作，必须满足以下要求：

- Yale 集成必须支持该锁。
- [Yale Access Bluetooth 集成](/home-assistant/integrations/yalexs_ble)必须支持该锁。
- 蓝牙集成必须处于活动状态且正常工作。
- 该锁必须可被 [Yale Access Bluetooth 集成](/home-assistant/integrations/yalexs_ble)发现。
- 使用 Yale 集成登录的账户必须拥有离线密钥。

### 离线密钥更新故障排除

- 如果您不知道哪个账户拥有离线密钥，请使用每个不同的 Owner 账户配置 Yale 集成，直到找到持有密钥的那个账户。您可能需要创建一个新的所有者账户并授予该账户访问您锁的权限，以强制密钥与云服务同步。
- 确保锁在范围内且可被 [Yale Access Bluetooth 集成](/home-assistant/integrations/yalexs_ble)发现。

## 通过锁操作进行在场检测

使用锁操作传感器，您可以检测用户何时操作锁并且实际在场（而非远程）。下面的自动化示例（添加到 `automations.yaml` 中）将在 Yale 中名为“John Doe”的用户通过键盘（如果存在）、通过手机蓝牙或通过自动解锁来锁门或解锁门时触发。传感器的状态将是 Yale 返回的操作锁的一方的名称。

```yaml
- alias: "John Doe locks or unlocks the Front Door"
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
