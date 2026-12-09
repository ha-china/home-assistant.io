---
title: "自动化 Home Assistant"
description: "让您的家通过自动化自动做出反应。在自动化编辑器中创建自动化，无需编写代码，并了解自动化的工作原理、如何测试以及如何修复。"
---

{% term automation %}（自动化）可以让您的家在发生某些事情时自动做出反应，例如在日落时开灯，或在您接到电话时暂停音乐。您可以在自动化编辑器中，通过选择您的{% term devices %}（设备）和{% term entities %}（实体）来创建自动化。无需编写代码。

## 入门

- 要逐步创建您的第一个自动化，请按照教程[创建您的第一个自动化](/home-assistant/getting-started/automation/)操作。
- 要了解自动化的组成部分，请参阅[理解自动化](/home-assistant/docs/automation/basics/)。
- 要使用他人已经制作好的自动化，请参阅[使用自动化蓝图](/home-assistant/docs/automation/using_blueprints/)。

## 了解更多

- [自动化如何对变化做出反应](/home-assistant/docs/automation/how-automations-react-to-changes/)：为什么自动化是在某事发生时启动，而不是在某事为真时启动。
- [使用哪种工具](/home-assistant/docs/automation/which-tool-to-use/)：何时使用自动化、脚本、场景、蓝图或辅助元素。

## 自动化中可以使用的内容

要查询自动化中可以使用的内容，请使用以下参考：

- [所有触发器](/home-assistant/triggers/)：每个触发器，按集成分组。
- [所有条件](/home-assistant/conditions/)：每个条件，按集成分组。
- [所有动作](/home-assistant/actions/)：每个动作，按集成分组。
- [所有构建块](/home-assistant/building-blocks/)：控制动作流程的步骤，例如等待、选择和重复。
- [目标](/home-assistant/docs/automation/targets/)：当您选择区域、楼层、标签或设备时，触发器、条件或动作所涵盖的实体。
- [模板中的触发器数据](/home-assistant/docs/automation/trigger-data/)：每个触发器传递给模板的数据。

## 设置自动化

要创建和调整您的自动化，请参阅以下页面：

- [自动化编辑器](/home-assistant/docs/automation/editor/)：如何创建和编辑自动化。
- [自动化模式](/home-assistant/docs/automation/modes/)：当自动化仍在运行时再次启动会发生什么。
- [YAML 中的自动化](/home-assistant/docs/automation/yaml/)：完整的 YAML 结构，以及仅在 YAML 中可用的选项。

## 脚本、场景和蓝图

自动化通常与脚本、场景和蓝图配合使用：

- [脚本](/home-assistant/docs/script/)：保存的步骤列表，在您启动时运行，例如从自动化或仪表盘启动。
- [场景](/home-assistant/docs/scene/)：一步将一组设备设置为保存的状态。
- [蓝图](/home-assistant/docs/blueprint/)：现成的自动化和脚本，您可以安装并根据自己的家庭进行调整。

## 出现问题时

- [测试自动化](/home-assistant/docs/automation/testing/)：运行自动化或单个步骤，并查看其追踪信息。
- [自动化故障排除](/home-assistant/docs/automation/troubleshooting/)：按症状查找常见问题的原因。
