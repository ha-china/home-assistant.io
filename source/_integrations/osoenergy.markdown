---
description: 有关如何将 OSO Energy 设备与 Home Assistant 集成的说明。
ha_release: '2024.1'
ha_domain: osoenergy
---

Home Assistant 的 **OSO Energy** {% term integration %} 允许您与 [OSO Energy](https://www.osoenergy.no) 提供的受支持设备和服务进行交互。

此 OSO Energy 集成使用订阅密钥进行配置，用户可以在 [OSO Energy 网站](https://portal.osoenergy.no/)上为自己的账户创建该密钥，然后在 Home Assistant 中进行配置。配置完成后，Home Assistant 将检测并添加所有 OSO Energy 设备。

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

## 二进制传感器

**OSO Energy** 集成将 OSO Energy 数据以二进制传感器（binary sensor）的形式呈现。它提供以下二进制传感器：

- 额外能量（Extra energy）
  - 指示热水器当前是否处于额外能量/高需求状态。
- 节能（Power save）
  - 指示热水器当前是否处于节能/睡眠模式状态。
- 加热（Heating）
  - 指示热水器当前是否正在加热水。

## 传感器

**OSO Energy** 集成将 OSO Energy 数据以传感器（sensor）的形式呈现。它提供以下传感器：

- 热水器加热模式（Heater Mode）。
  - 指示设备当前的加热模式。
- 热水器优化模式（Optimization Mode）。
  - 指示设备根据外部因素（例如电价）管理加热的方式。
- 热水器功率负载（kW）（Power load）。
  - 指示热水器当前的功率负载——即当前从电网获取的能量。
- 热水器可用热水容量（kWh）（Tapping capacity）。
  - 指示当前已储存且可供使用的能量——即热水器当前的 kWh 等效容量。
- 热水器 40°C 混合水容量（L）（Capacity mixed water at 40°C）。
  - 指示将热水器中的水与进水自来水混合以产生 40°C 的水后，当前可排出的水量。
- 热水器 V40 最小值（L）（V40 Min）。
  - 当前允许的 40°C 混合水最小量。当当前容量低于此阈值时，热水器将开启以防冷水功能。
- 热水器 V40 最小值的最低水平（L）（Minimum Level of V40 Min）。
  - 热水器正常运行期间 V40 Min 传感器可达到的下限。可能因热水器类型而异。
- 热水器 V40 最小值的最高水平（L）（Maximum Level of V40 Min）。
  - 热水器正常运行期间 V40 Min 传感器可达到的上限。可能因热水器类型而异。
- 顶部温度（Temperature top）
  - 热水器顶部传感器当前测得的水温。
- 中部温度（Temperature middle）
  - 热水器中部传感器当前测得的水温。
- 底部温度（Temperature bottom）
  - 热水器底部区段当前测得的水温。
- 单线温度（Temperature one）
  - 热水器单线传感器当前测得的水温。

## 热水器

OSO Energy 热水器集成将您的 OSO Energy 设备集成到 Home Assistant 中。

热水器实体（entity）提供以下功能：

- 调整目标温度
- 启用/禁用离家模式（将激活热水器的“假日模式”）

它支持以下 OSO Energy 设备：

- 热水器
- 传感器
