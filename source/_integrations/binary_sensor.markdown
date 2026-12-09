---
description: 如何在 Home Assistant 中设置二进制传感器的说明。
ha_release: 0.9
ha_domain: binary_sensor
---

二进制传感器（binary sensor）与其他[传感器](/home-assistant/integrations/sensor)类似，都会监测不同实体的状态和状况。二进制传感器的不同之处在于，它们只能返回两个互斥值中的一个。
例如，用于窗户的二进制传感器可能报告 `open` 或 `closed`，开关可能报告 `on` 或 `off`，某种状况可能报告 `true` 或 `false`。

正是这种*非此即彼*的限制使这些传感器成为二进制传感器。它们本质上是数字的，而模拟传感器（如温度和重量传感器）则返回一系列数值。

当您添加设备集成时，某些二进制传感器会自动创建。
例如，添加 [ecobee 集成](/home-assistant/integrations/ecobee/)会创建一个用于检测房间占用情况的二进制传感器。其他二进制传感器可以使用[模板集成](/home-assistant/integrations/template/)或[输入布尔辅助元素](/home-assistant/integrations/input_boolean)手动创建。

{% include integrations/building_block_integration.md %}

## 二进制传感器状态

二进制传感器有两种状态：`on` 或 `off`。在 Home Assistant 界面中，其设备类别决定了每种状态显示的图标和标签。例如，锁的二进制传感器在状态为 `on` 时显示**已解锁**，在状态为 `off` 时显示**已上锁**。

此外，该实体还可能具有以下状态。每一项都显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：该实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 设备类别

设备类别告诉 Home Assistant 二进制传感器检测的是什么，例如打开的门或移动。Home Assistant 使用设备类别来选择 `on` 和 `off` 的图标和标签，例如**打开**和**关闭**。设备类别还决定了您可以在哪里使用该二进制传感器，例如在触发器和条件中、在[安全仪表盘](/home-assistant/dashboards/dashboards/#security-dashboard)上，或在语音助手中。如果二进制传感器没有出现在您期望的位置，请检查其设备类别。

提供该二进制传感器的集成会设置设备类别。当您使用[模板辅助元素](/home-assistant/integrations/template/)自行创建二进制传感器时，您可以选择设备类别。

### 自动化和模板中的设备类别

- 自动化：某些设备类别有自己的触发器和条件，例如[门已打开](/home-assistant/triggers/door.opened/)。在您的二进制传感器中，这些触发器和条件只会列出具有该设备类别的传感器。下面的列表显示了每个设备类别的触发器和条件。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `door`。例如，您可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

没有设备类别的二进制传感器会显示 **On** 和 **Off** 作为其状态标签。

每一项都显示您在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的设备类别。每项下方是界面为 `on` 和 `off` 状态显示的标签，以及该设备类别的触发器和条件（如果有的话）。

- **电池**（`battery`）：显示电池电量是否低。
  - **电量低**（`on`）
  - **正常**（`off`）
  - 触发器：[电池电量低](/home-assistant/triggers/battery.became_low/)、[电池电量不再低](/home-assistant/triggers/battery.no_longer_low/)
  - 条件：[电池电量低](/home-assistant/conditions/battery.is_low/)、[电池电量不低](/home-assistant/conditions/battery.is_not_low/)
- **充电中**（`battery_charging`）：显示电池是否正在充电。在**显示为**下，此类型称为**电池充电中**。
  - **充电中**（`on`）
  - **未充电**（`off`）
  - 触发器：[电池开始充电](/home-assistant/triggers/battery.started_charging/)、[电池停止充电](/home-assistant/triggers/battery.stopped_charging/)
  - 条件：[电池正在充电](/home-assistant/conditions/battery.is_charging/)、[电池未在充电](/home-assistant/conditions/battery.is_not_charging/)
- **一氧化碳**（`carbon_monoxide`）：显示是否检测到一氧化碳。
  - **已检测到**（`on`）
  - **正常**（`off`）
  - 触发器：[一氧化碳已清除](/home-assistant/triggers/air_quality.co_cleared/)、[检测到一氧化碳](/home-assistant/triggers/air_quality.co_detected/)
  - 条件：[一氧化碳已清除](/home-assistant/conditions/air_quality.is_co_cleared/)、[检测到一氧化碳](/home-assistant/conditions/air_quality.is_co_detected/)
- **寒冷**（`cold`）：显示某物是否寒冷。
  - **寒冷**（`on`）
  - **正常**（`off`）
- **连接**（`connectivity`）：显示设备是否已连接。
  - **已连接**（`on`）
  - **已断开**（`off`）
- **门**（`door`）：显示门是否打开。
  - **打开**（`on`）
  - **关闭**（`off`）
  - 触发器：[门已关闭](/home-assistant/triggers/door.closed/)、[门已打开](/home-assistant/triggers/door.opened/)
  - 条件：[门已关闭](/home-assistant/conditions/door.is_closed/)、[门已打开](/home-assistant/conditions/door.is_open/)
- **车库门**（`garage_door`）：显示车库门是否打开。
  - **打开**（`on`）
  - **关闭**（`off`）
  - 触发器：[车库门已关闭](/home-assistant/triggers/garage_door.closed/)、[车库门已打开](/home-assistant/triggers/garage_door.opened/)
  - 条件：[车库门已关闭](/home-assistant/conditions/garage_door.is_closed/)、[车库门已打开](/home-assistant/conditions/garage_door.is_open/)
- **气体**（`gas`）：显示是否检测到气体。
  - **已检测到**（`on`）
  - **正常**（`off`）
  - 触发器：[气体已清除](/home-assistant/triggers/air_quality.gas_cleared/)、[检测到气体](/home-assistant/triggers/air_quality.gas_detected/)
  - 条件：[气体已清除](/home-assistant/conditions/air_quality.is_gas_cleared/)、[检测到气体](/home-assistant/conditions/air_quality.is_gas_detected/)
- **玻璃破碎**（`glass_break`）：显示是否检测到玻璃破碎。
  - **检测到玻璃破碎**（`on`）
  - **正常**（`off`）
- **高温**（`heat`）：显示某物是否炎热。
  - **炎热**（`on`）
  - **正常**（`off`）
- **光线**（`light`）：显示是否检测到光线。
  - **检测到光线**（`on`）
  - **无光线**（`off`）
  - 触发器：[光照水平已清除](/home-assistant/triggers/illuminance.cleared/)、[检测到光照水平](/home-assistant/triggers/illuminance.detected/)
  - 条件：[检测到光照水平](/home-assistant/conditions/illuminance.is_detected/)、[未检测到光照水平](/home-assistant/conditions/illuminance.is_not_detected/)
- **锁**（`lock`）：显示锁是否未上锁。
  - **已解锁**（`on`）
  - **已上锁**（`off`）
- **潮湿**（`moisture`）：显示是否检测到潮湿，例如漏水。
  - **潮湿**（`on`）
  - **干燥**（`off`）
  - 触发器：[潮湿已清除](/home-assistant/triggers/moisture.cleared/)、[检测到潮湿](/home-assistant/triggers/moisture.detected/)
  - 条件：[检测到潮湿](/home-assistant/conditions/moisture.is_detected/)、[未检测到潮湿](/home-assistant/conditions/moisture.is_not_detected/)
- **移动**（`motion`）：显示是否检测到移动。
  - **已检测到**（`on`）
  - **正常**（`off`）
  - 触发器：[移动已清除](/home-assistant/triggers/motion.cleared/)、[检测到移动](/home-assistant/triggers/motion.detected/)
  - 条件：[检测到移动](/home-assistant/conditions/motion.is_detected/)、[未检测到移动](/home-assistant/conditions/motion.is_not_detected/)
- **正在移动**（`moving`）：显示某物是否正在移动。
  - **正在移动**（`on`）
  - **未移动**（`off`）
- **占用**（`occupancy`）：显示房间或区域是否有人占用。
  - **已检测到**（`on`）
  - **正常**（`off`）
  - 触发器：[占用已清除](/home-assistant/triggers/occupancy.cleared/)、[检测到占用](/home-assistant/triggers/occupancy.detected/)
  - 条件：[检测到占用](/home-assistant/conditions/occupancy.is_detected/)、[未检测到占用](/home-assistant/conditions/occupancy.is_not_detected/)
- **开口**（`opening`）：显示某物是否打开，例如橱柜或抽屉。
  - **打开**（`on`）
  - **关闭**（`off`）
- **插头**（`plug`）：显示某物是否已插入。
  - **已插入**（`on`）
  - **已拔出**（`off`）
- **电源**（`power`）：显示是否检测到电源。
  - **On**（`on`）
  - **Off**（`off`）
- **在家**（`presence`）：显示是否有人在家。
  - **在家**（`on`）
  - **离家**（`off`）
- **问题**（`problem`）：显示是否存在问题。
  - **有问题**（`on`）
  - **正常**（`off`）
- **运行中**（`running`）：显示某物是否正在运行。
  - **运行中**（`on`）
  - **未运行**（`off`）
- **安全**（`safety`）：显示某物是否不安全。
  - **不安全**（`on`）
  - **安全**（`off`）
- **烟雾**（`smoke`）：显示是否检测到烟雾。
  - **已检测到**（`on`）
  - **正常**（`off`）
  - 触发器：[烟雾已清除](/home-assistant/triggers/air_quality.smoke_cleared/)、[检测到烟雾](/home-assistant/triggers/air_quality.smoke_detected/)
  - 条件：[烟雾已清除](/home-assistant/conditions/air_quality.is_smoke_cleared/)、[检测到烟雾](/home-assistant/conditions/air_quality.is_smoke_detected/)
- **声音**（`sound`）：显示是否检测到声音。
  - **已检测到**（`on`）
  - **正常**（`off`）
- **防拆**（`tamper`）：显示是否检测到破坏行为。
  - **检测到破坏**（`on`）
  - **正常**（`off`）
- **更新**（`update`）：显示是否有可用更新。
  - **有可用更新**（`on`）
  - **已是最新**（`off`）
- **振动**（`vibration`）：显示是否检测到振动。
  - **已检测到**（`on`）
  - **正常**（`off`）
  - 触发器：[振动已清除](/home-assistant/triggers/vibration.cleared/)、[检测到振动](/home-assistant/triggers/vibration.detected/)
  - 条件：[检测到振动](/home-assistant/conditions/vibration.is_detected/)、[未检测到振动](/home-assistant/conditions/vibration.is_not_detected/)
- **窗户**（`window`）：显示窗户是否打开。
  - **打开**（`on`）
  - **关闭**（`off`）
  - 触发器：[窗户已关闭](/home-assistant/triggers/window.closed/)、[窗户已打开](/home-assistant/triggers/window.opened/)
  - 条件：[窗户已关闭](/home-assistant/conditions/window.is_closed/)、[窗户已打开](/home-assistant/conditions/window.is_open/)

对于测量数值的传感器，请参阅[传感器设备类别](/home-assistant/integrations/sensor/#device-class)。

### 更改二进制传感器的设备类别

如果二进制传感器显示的类型不正确，例如显示为开口而不是门，您可以更改其设备类别。

只有当二进制传感器具有唯一 ID 时，您才能在 UI 中更改设备类别。没有唯一 ID 的二进制传感器会在其实体设置中显示一条消息。对于此类二进制传感器，您可以通过[自定义](/home-assistant/docs/configuration/customizing-entities/#customizing-an-entity-in-yaml)在 YAML 中更改设备类别。

1. 前往 {% my entities title="**设置** > **设备与服务** > **实体**" %} 并选择该二进制传感器。
2. 在右上角，选择**设置** {% icon "mdi:cog-outline" %}。
3. 在**显示为**下，选择与您的设备匹配的类型。
4. 选择**更新**。
   - 结果：该二进制传感器在触发器和仪表盘中将显示为新类型。

如果您使用模板辅助元素创建了该二进制传感器，请改为在模板辅助元素的选项中更改设备类别。
