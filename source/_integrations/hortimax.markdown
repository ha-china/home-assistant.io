---
description: 将 Ridder HortiMaX Pro 温室控制器集成到 Home Assistant 的说明。
ha_release: 2026.9
ha_domain: hortimax
---

**Ridder HortiMaX Pro** {% term integration %} 通过 HortOS Automation API 读取
[Ridder](https://www.ridder.com/) 温室过程控制器的测量数据。

HortiMaX Pro 控制器负责管理温室的气候、灌溉、遮阳幕和照明。本集成将控制器测量的所有数据——
空气和管道温度、湿度、通风口和遮阳幕位置、灌溉量、气象站读数、燃气和电力使用情况——
以传感器的形式呈现在 Home Assistant 中。

该集成是**只读的**：它从不写入设定值，也不会以任何方式改变控制器运行温室的方式。种植决策仍由
HortiMaX Pro 负责。

{% important %}
这是一个由社区构建的集成。它不是 Ridder 的官方产品，
未获得 Ridder 的认证，Ridder 也不提供支持。

Ridder 的支持范围仅限于 HortOS Automation API 本身。与本集成相关的任何问题
均由 Home Assistant 社区负责。
{% endimportant %}

## 前提条件

您需要一个 HortOS Automation API 的 API 密钥。请向您的
Ridder 客户经理申请；这不是您可以在
HortiMaX Pro 界面中自行生成的。API 密钥和 API 归 Ridder 所有；获取和
使用它们与安装本集成是分开的。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "HortOS Automation API 的 API 密钥，可访问您组织中的所有控制器。"
{% endconfiguration_basic %}

一个配置条目覆盖整个组织，因此您的 API 密钥
能访问到的所有控制器都会被一次性添加。

## 设备与实体

本集成镜像了 HortOS 数据模型的两个层级：

- 每个**控制器**成为一个设备。
- 控制器内的每个**数据源**——气象站、通风
  组、阀门组、遮阳幕、计量表——都成为自己的设备，并
  与其控制器关联。
- 数据源的每个**读数**成为一个传感器。

一个控制器会为每个数据源报告几十个不同的读数，将所有数据源
统计在内后，会产生数百个传感器。含义明确的读数
会获得设备类别、单位和合理的显示精度。属于内部状态或覆盖代码的读数
默认创建为**禁用**状态，这样控制器就不会用大量在 HortiMaX Pro 之外毫无意义的实体
淹没您的实例。如果您了解某个特定代码的含义，可以在设备
页面中启用它们。

标识符以 `ActualSetting` 结尾的传感器报告的是配置的设定值
而非测量值，并显示在其设备的诊断部分中。

## 数据更新

本集成每分钟对每个控制器轮询一次 HortOS API，这与
控制器发布变更读数的频率相匹配。值未发生变化的读数
会将其之前的时间戳保留最多五分钟。

## 已知限制

- HortOS Automation API 仍在不断演进，Ridder 不保证
  对社区集成的向后兼容性。因此，API 变更可能会在版本之间
  重命名、更改或移除传感器。
- 本集成是只读的。设计上，无法从
  Home Assistant 更改设定值。
- 某些读数被编码为数字，用于索引 API 未公开的查找表，
  例如天气状态代码。风向会被解码为方位角；其余编码读数
  以原始数字显示。
- 传感器名称源自控制器报告的读数标识符，
  无论您的 Home Assistant 实例使用何种语言，名称均为英文。
- 本集成与 HortOS 云端 API 通信。目前尚无法直接访问本地部署的 HortOS 服务器，
  这仅在您的组织没有云端端点时才有影响。
- 如果您的 API 密钥可访问多个控制器，而其中一个变得
  不可达，则所有控制器的实体都会变为不可用，直到下一次
  成功更新，而不仅仅是故障控制器的实体。

## 故障排除

### 集成无法连接

请检查 API 密钥是否仍然有效，以及您的 Home Assistant 实例是否可以
访问 HortOS API。该 API 允许每个密钥每 15 秒发出 100 个请求；
如果您在其他地方使用相同的密钥，两者可能会相互干扰。

### 传感器缺失

无法分类的读数[默认被禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。打开设备
页面，选择显示隐藏实体数量的那一行（例如，
**+ 12 entities not shown**），然后启用您需要的传感器。

如果某个读数完全缺失，则说明控制器没有通过
API 报告它。请在 HortiMaX Pro 中检查该数据源是否已启用。

### 在哪里寻求帮助

Ridder 支持的是 HortOS Automation API，而不是本集成。有关 API 的问题——
包括如何获取 API 密钥或控制器为何报告某个特定值——请
咨询您的 Ridder 客户经理。

对于集成本身的问题，请使用 Home Assistant
[社区论坛](https://community.home-assistant.io/)或本页面侧边栏中
链接的问题追踪器。

## 移除集成

本集成遵循标准的集成移除流程。无需
执行任何额外步骤。

{% include integrations/remove_device_service.md %}
