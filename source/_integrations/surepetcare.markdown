---
description: 将 Sure Petcare 猫门和宠物门集成到 Home Assistant 的说明。
ha_release: 0.104
ha_domain: surepetcare
---

**Sure Petcare** {% term integration %} 集成（integration）可让您获取 Sure Petcare Connect 宠物门或猫门的相关信息。

{% include integrations/config_flow.md %}

## 支持的功能

以下是 Sure Petcare 集成中可用的实体（entity）。

### 宠物

#### 二进制传感器

- **Presence**：宠物是否在室内（在场状态）。

#### 传感器

- **Last seen flap device ID**：宠物最后使用的门设备 ID（对[宠物选择位置蓝图](#pet-select-location-template-entity)很有用）。如果最后的状态不是来自门更新，则为 `unknown`。此传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Last seen user ID**：最后手动更改宠物位置的用户 ID（对[宠物选择位置蓝图](#pet-select-location-template-entity)很有用）。如果最后的状态不是来自手动更新，则为 `unknown`。此传感器默认禁用。

### 宠物门和猫门

#### 二进制传感器

- **Connectivity**：设备连接状态（在线）；在可用时显示设备 RSSI。

#### 锁

- **Locked in**：锁定状态：门已锁定，仅允许进入。
- **Locked out**：锁定状态：门已锁定，仅允许外出。
- **Locked all**：锁定状态：门已双向锁定。

#### 传感器

- **Battery level**：电池电量百分比（由电池电压计算得出）。

### 喂食器

#### 二进制传感器

- **Connectivity**：喂食器连接状态（在线）；在可用时显示设备 RSSI。

#### 传感器

- **Battery level**：电池电量百分比（由电池电压计算得出）。

### Felaqua

#### 二进制传感器

- **Connectivity**：Felaqua 连接状态（在线）；在可用时显示设备 RSSI。

#### 传感器

- **Felaqua**：碗中剩余的水量。
- **Battery level**：电池电量百分比（由电池电压计算得出）。

### Hub

#### 二进制传感器

- **Connectivity**：Hub 连接状态（在线）；属性包括 `led_mode` 和 `pairing_mode`。

{% include integrations/actions.md %}

## 蓝图

### 宠物选择位置（模板实体）

<!-- markdownlint-disable MD034 -->
{% my blueprint_import badge blueprint_url="https://gist.github.com/Zhephyr54/846f369dce673a989e141e9c2555e4d2" %}
<!-- markdownlint-enable MD034 -->

为宠物创建一个表示其当前位置的选择实体。
如果您有多个不直接通向室外的门，而现有的二进制传感器无法准确反映宠物的位置，这尤其有用。

最多支持 10 个门。

同步仅为单向。虽然宠物选择位置是从宠物二进制传感器同步的，但手动更改选择实体的状态不会影响宠物二进制传感器（因此也不会影响 Sure Petcare）。
