---
title: "ZWave 实体 ID"
description: "关于 ZWave 实体 ID 的过去与未来的信息。"
date: 2017-06-15 08:00:00 -0400
date_formatted: "June 15, 2017"
author: Adam Mills
categories: Technology
---

ZWave 的 entity_id 长期以来一直是 Home Assistant 中令人头疼的问题。我们面临的第一个问题是，由于节点发现的顺序不同，每次运行时 entity_id 可能会以不同的名称被发现。为了解决这个问题，我们在 entity_id 后面添加了节点 ID 作为后缀。这确保了每次运行时 entity_id 都是确定性生成的，但在某些边缘情况下会出现冲突，因此还需要添加额外的后缀。这样生成的 entity_id 虽然可用，但使用起来很困难，也让 ZWave 成为 Home Assistant 其他组件中一个奇怪的例外。

多亏了 [@turbokongen] 的出色工作，现在可以在 Home Assistant 前端新的 ZWave 面板中使用越来越多的 ZWave 配置选项。这些新功能之一是支持重命名 ZWave 节点及其底层的值。（这些重命名会持久化保存在 zwcfg_*.xml 中）这一点很重要，因为这些项组合起来构成了 Home Assistant 实体名称，而实体名称又用于生成 entity_id。现在这些选项可用后，ZWave 用户可以重命名节点和值，从而影响 Home Assistant 生成的 entity_id。

既然用户能够控制这些名称了，我们将对 ZWave 实体的 entity_id 生成方式做出更改。ZWave 的 entity_id 将改回使用 Home Assistant 核心基于实体名称的标准 entity_id 生成方式。今后，如果在生成 entity_id 时出现冲突，将会添加一个后缀，用户需要自行重命名节点和值以避免冲突。这与 Home Assistant 中任何其他平台在发现两个同名设备时的处理方式相同。

在 0.47 版本发布时，此功能将是可选加入的。在 configuration.yaml 中的 `zwave:` 下设置 `new_entity_ids: true` 即可启用新的生成方式。0.48 之后，此功能将变为可选退出。从 0.48 开始，除非你声明了 `new_entity_ids: false`，否则你将切换到新的 entity_id 生成方式。在未来的某个尚未确定的时间点，旧的 entity_id 生成方式将被完全移除。

我相信所有 ZWave 用户都明白，当前的 entity_id 并不容易使用。在 configuration.yaml 中输入它们很麻烦，而且如果节点需要重新加入网络，它们就会失效。我们知道不向后兼容的更改会带来痛苦，因此我们会尽一切努力让这一变更尽可能平稳地推出。最终结果应该会大大简化大多数 ZWave 配置。我们希望这一变更最终能让 ZWave 的使用变得容易得多，并让 ZWave 配置与其他 Home Assistant 平台更加接近。

[@turbokongen]: https://github.com/turbokongen
