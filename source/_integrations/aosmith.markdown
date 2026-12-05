---
description: 将您的 A. O. Smith 热水器与 Home Assistant 集成的说明。
ha_release: 2024.1
ha_domain: aosmith
---

**A. O. Smith** {% term integration %} 集成允许您从 Home Assistant 控制兼容的、支持 A. O. Smith iCOMM 的热水器。

在使用此集成之前，您的热水器必须已连接到 Wi-Fi 网络，并使用 A. O. Smith 移动应用（[iOS](https://apps.apple.com/app/id456489822)/[Android](https://play.google.com/store/apps/details?id=com.aosmith.warrantycheck)）绑定到您的账户。

## 已知兼容型号

- EE9-40R55DV
- EE9-40H55DV
- EE9-50R55DV
- EE9-50H55DV
- EE12-50R55DVF
- EE12-50H55DVF
- EE12-55H55DVF
- HETF-50-100
- HPA10-40H45DV
- HPA10-50H45DV
- HPA10-66H45DV
- HPA10-80H45DV
- HPS10-50H45DV
- HPS10-66H45DV
- HPS10-80H45DV
- HPSX-50-DHPT
- HPSX-50-DHPT 2
- HPSX-66-DHPT
- HPSX-66-DHPT 2
- HPSX-80-DHPT
- HPSX-80-DHPT 2
- HPTA-40
- HPTA-50
- HPTA-66
- HPTA-80
- HPTS-50
- HPTS-66
- HPTS-80
- HPV10-50H01DV
- HPV10-66H01DV
- HPV10-80H01DV

可以使用 A. O. Smith 移动应用控制的热水器应与此集成兼容。如果您的热水器未被此集成检测到，但可以通过移动应用进行控制，请[在 GitHub 上提交 issue](https://github.com/home-assistant/core/issues/new?template=bug_report.yml&integration_name=A.%20O.%20Smith&integration_link=https%3A%2F%2Fwww.home-assistant.io%2Fintegrations%2Faosmith)，以便添加支持。同样，如果您的热水器可以与此集成配合使用，但其型号未在此处列出，请[提交文档 issue](https://github.com/home-assistant/home-assistant.io/issues/new?template=feedback.yml&url=https%3A%2F%2Fwww.home-assistant.io%2Fintegrations%2Faosmith)，以便将其添加到列表中。

{% include integrations/config_flow.md %}

## 平台

### 热水器

热水器实体（entity）提供以下功能：
- 调节目标温度
- 更改运行模式
- 启用/禁用离家模式（会将热水器设置为“度假”模式）

#### 运行模式

此表格显示了支持的运行模式。可用模式取决于您的具体热水器型号。

| A. O. Smith 应用中显示的模式 | Home Assistant 中显示的模式 | `water_heater.set_operation_mode` 动作的模式名称 |
| ---------------------------------- | -------------------------------- | ------------------------------------------------------ |
| Electric/Standard                  | Electric                         | `electric`                                             |
| Hybrid                             | Eco                              | `eco`                                                  |
| Heat Pump                          | Heat Pump                        | `heat_pump`                                            |
| Vacation                           | N/A - 使用离家模式               | N/A - 使用 `water_heater.set_away_mode`                 |

### 传感器

以下传感器实体可用：
- 热水可用量（百分比）
- 能耗

### 选择（Select）

如果您的热水器支持“Hot Water+”功能，将添加一个选择实体来控制 Hot Water+ 等级。

## 免责声明

此集成与 A. O. Smith 无关联，也未获得其认可。
