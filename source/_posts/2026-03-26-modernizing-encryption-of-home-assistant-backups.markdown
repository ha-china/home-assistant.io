---
layout: post
title: "Modernizing encryption of Home Assistant backups"
description: "We're bringing your Home Assistant backups fully up to date. Rolling out with release 2026.4, SecureTar v3 has independently audited, best-in-class encryption."
date: 2026-03-26 00:00:00
date_formatted: "March 26, 2026"
author:
  - Erik Montnémery
  - Stefan Agner
comments: true
categories: Announcements
og_image: /images/blog/2026-03-modernizing-encryption-of-home-assistant-backups/art.webp
---
<img src="/images/blog/2026-03-modernizing-encryption-of-home-assistant-backups/art.webp" alt="Modernizing encryption of Home Assistant backups" style="border: 0;box-shadow: none;">

备份是那些安静而强大的功能之一：正常工作时你不会注意到它，但当你需要它时，它就是一切。多年来，我们不断改进 Home Assistant 内置的备份格式，以确保其安全可靠，尤其是在备份到远程位置时。随着现代密码学的发展，我们需要构建一个与之匹配的系统。SecureTar v3 是一个专门构建的库，用于使用现代密码学以及更安全、更强大的默认设置来创建和读取受密码保护的 Home Assistant 备份。

为了确保把这件事做好，我们委托领先的安全工程公司 <a href="https://trailofbits.com/" target="_blank" rel="noopener">Trail of Bits</a> 对我们的工作进行了独立审计。他们的审查发现，SecureTar v3 在哈希和加密等核心安全算法方面遵循了一流的最佳实践。他们还指出了三个可以改进的方面，并在后续审查中确认这些问题已得到解决。此次审计由 <a href="https://www.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation</a> 出资，以便我们能够投资于保护用户隐私、安全和控制权的改进。

从 2026 年 4 月 1 日发布的 2026.4 版本开始，你的备份将自动使用这种新的加密方式。请注意，在此变更之后，旧备份仍然可以正常工作并可以被读取（参见下方的"建议的后续步骤"）。欲了解更多技术细节，请继续阅读……

<!--more-->

## 一点历史

Home Assistant 备份一直默认加密，并使用高熵密钥，以帮助确保你的数据安全。在我们推出备份功能时，早期格式（v1 和 v2）使用了相同的 AES-128 加密变体，以及一个简单的密钥派生（将你的密码短语转换为实际加密密钥的代码）。<a href="https://github.com/samrocketman" target="_blank" rel="noopener">Sam Gleske</a> 提请我们注意，密钥派生步骤已不再符合现代标准。

值得强调一个重要事实：Home Assistant 的密码短语生成器已经能够生成长且高熵的密码短语。这意味着，如果使用了此功能，之前创建的备份是很难被破解的。为了证明这一点，我们计算得出，对备份进行暴力破解密码短语攻击（攻击者快速尝试大量密码）要成功所需的时间将超过一个人的平均寿命。

尽管如此，由于高级用户仍可能手动生成不安全的密码短语，而且该库的内部加密原语也有改进空间，我们决定全面改造 SecureTar，采用一流的算法，并通过外部审计来验证这项工作。

## 我们做了哪些更改以及原因

目标很简单：选择现代且经过充分研究的算法，避免可能削弱机密性或完整性的设计错误，并让 v3 成为安全的默认选择。

SecureTar v3 设计的亮点：

- **现代密钥派生：** SecureTar v3 使用 Argon2id 进行基于密码的密钥派生。Argon2id 是一种内存困难算法，可大幅提高暴力破解攻击的代价。
- **现代加密与认证：** 加密由 libsodium secretstream API（在 Python 中通过 PyNaCl 暴露）提供，它使用 XChaCha20-Poly1305 实现了健壮的流式认证加密构造。这种组合同时提供了机密性（没有人能读取你的数据）和完整性/认证（没有人能在不被察觉的情况下篡改数据）。
- **更安全的默认设置与解析：** 我们设置了更安全的默认值，使新备份使用 v3，并修复了解析逻辑，以避免将损坏的数据静默地当作有效的旧版备份处理。

我们做出这些选择，是为了确保 SecureTar 能够抵御现代攻击，并且从安全角度更容易推理。

## Trail of Bits 的独立审计

在实现 SecureTar v3 之后，我们委托 Trail of Bits 进行了聚焦的安全评估和修复审查。以下是审查发现：

1. **验证比较中的时序侧信道（信息级）：** 审计指出了我们在检查验证密钥时的一个轻微编码问题。这并不构成安全风险（该值以明文形式存储在文件头中），但我们还是将检查更新为更安全的形式，以便安全工具不再标记它。
2. **不安全地回退到旧协议版本（信息级）：** 文件头解析逻辑可能被损坏的数据干扰；我们更新了逻辑，使损坏的文件头抛出错误，而不是静默回退。
3. **GitHub Actions 工作流中的供应链风险（中等级）：** 工作流步骤未固定到特定的提交哈希，且使用了宽泛的权限，使构建过程可能面临供应链攻击。我们将 action 固定到特定的提交哈希，并收紧了权限。

至关重要的是，Trail of Bits 的修复后审查确认所有三项发现均已解决。这表明我们不仅采用了现代密码学，还弥补了审计暴露的漏洞。

你可以在 <a href="https://github.com/trailofbits/publications/blob/master/reviews/2026-03-open-home-foundation-securetar-v3-securityreview.pdf" target="_blank" rel="noopener">Trail of Bits 报告</a> 中阅读有关审计和修复的更多信息。

## 你如何帮助支持这项工作

安全工作（尤其是外部审计和专业工程）需要花费资金。Open Home Foundation 提供了让我们能够开展这项工作的组织架构和资金。这些资金部分来自从基金会 <a href="https://www.openhomefoundation.org/structure/" target="_blank" rel="noopener">商业合作伙伴</a> 处购买官方 Home Assistant 或 ESPHome 产品，以及从 <a href="https://store.openhomefoundation.org/" target="_blank" rel="noopener">Open Home Foundation Store</a> 购买周边商品的用户：我们非常感谢你的支持！

正因如此，我们才能够委托专家、投入工程时间并验证修复。这项投资保护了用户的备份（其中通常包含配置、密码和 API 密钥、集成以及自动化），并让 Home Assistant 继续成为一个人人信赖的安全平台。

## 建议的后续步骤

- 确保将 Home Assistant 更新到最新版本。2026.4 版本包含 SecureTar v3。
- 更新到 2026.4 之后创建的任何加密备份都将使用 v3 的改进格式。
- 现有备份仍然是安全的，因为 Home Assistant 生成的密码短语足够强大。不过，为了额外的安全性，你可以在备份设置中重新生成加密密钥（使用备份设置页面底部的**更改加密密钥**选项）。
- 如果你使用 `ha backup` CLI 命令，或 `hassio.backup_full` 或 `hassio.backup_partial` 动作来创建备份，并且使用过较短/低熵的密码，你应该选择一个新密码。

## 给好奇的人：技术摘要

- 密钥派生：Argon2id（内存困难），为每个备份部分使用独立的子密钥。
- 加密 / AEAD：通过 libsodium secretstream（PyNaCl）使用 XChaCha20-Poly1305，密钥长度为 256 位。AEAD 意味着你的数据不仅被加密，还被认证（验证数据未被更改/未被篡改）。
- 审计：Trail of Bits：3 项发现（2 项信息级，1 项中等级），全部已解决。
- 构建加固：GitHub Actions 固定到提交 SHA，并收窄权限以降低供应链风险。

想了解更多？请查看 <a href="https://github.com/home-assistant-libs/securetar" target="_blank" rel="noopener">GitHub 上的 SecureTar 仓库</a>。

## 结语

安全是一个持续迭代的过程，这项最新工作为 Home Assistant 备份打下了更坚实的基础，也为长期维护这种安全性指明了更清晰的道路。

如果你想了解类似的过往工作，请参阅我们的一些其他文章：

- [我们过去的一次安全审计](/blog/2023/10/19/security-audits-of-home-assistant/)
- Home Assistant 2026.4 即将发布的版本说明

通过保持 Home Assistant 的安全，我们让这个平台对整个社区来说更安全、更值得信赖、也更令人愉悦。谢谢。
