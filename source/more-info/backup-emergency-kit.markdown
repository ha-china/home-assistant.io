---
title: "备份应急工具包"
description: "什么是备份应急工具包、如何下载并安全存储它，以及如何更改备份加密密钥。"
related:
  - docs: /common-tasks/general/backups/
    title: 备份
  - docs: /common-tasks/general/backups/#restoring-a-backup
    title: 恢复备份
---

Home Assistant 默认会对您的[备份](/home-assistant/common-tasks/general/backups/)进行加密。存储在 Home Assistant Link 上的备份始终是加密的。对于存储在[其他备份位置](/home-assistant/common-tasks/general/backups/#defining-backup-locations)的备份，您可以选择是否加密。要[恢复加密的备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)，您需要其加密密钥。备份应急工具包是一个包含此密钥的文本文件。它还包含您的 Home Assistant 的名称和地址，以及您下载该工具包的日期。

## 什么是加密，为什么备份要加密？

加密是一种将数据转换为编码格式的方法，这样只有拥有加密密钥的人才能读取它。这确保了您家中数据保持私密。因此，即使其他人拥有您的 Home Assistant 备份的副本，没有加密密钥他们也无法读取。

## 将备份应急工具包存储在安全的地方

1. 前往 {% my backup title="**Settings** > **System** > **Backups**" %}。
2. 下载应急工具包：
   - 如果您尚未设置备份，请选择 **Set up backups**。设置的第一步是 **Encryption key**，您可以在此下载应急工具包。完整步骤请参考[设置自动备份流程](/home-assistant/common-tasks/general/backups/#setting-up-an-automatic-backup-process)。
   - 如果您已经设置了备份，请在 **Encryption key** 卡片上，**Download emergency kit** 旁边选择 **Download**。
   - 如果卡片显示的是 **Set encryption key**，说明您还没有加密密钥。选择 **Set** 创建一个。下载应急工具包，然后选择 **Set encryption key** 保存密钥。
   - 要在不下载的情况下查看加密密钥，请在 **Show my encryption key** 旁边选择 **Show**。
3. 将工具包存储在 Home Assistant 之外的安全地方。
   - 没有加密密钥，就无法[恢复加密的备份](/home-assistant/common-tasks/general/backups/#restoring-a-backup)。
   - 如果您以后更改了加密密钥，请同时保留旧的工具包。您需要它来恢复更改之前创建的备份。

## 更改您的加密密钥

当您设置[备份](/home-assistant/common-tasks/general/backups/)时，Home Assistant 会自动创建一个加密密钥。它将此密钥用于您的所有备份。您可以将其替换为新密钥，之后 Home Assistant 会将新密钥用于所有未来的备份。要恢复更改之前创建的备份，您仍然需要之前的加密密钥。

1. 前往 {% my backup title="**Settings** > **System** > **Backups**" %}。
2. 在 **Encryption key** 卡片上，**Change encryption key** 旁边选择 **Change**。
   - 结果：将打开 **Save current encryption key** 步骤。
3. 保存您当前的加密密钥：在 **Download old emergency kit** 旁边选择 **Download**。您也可以复制该密钥。
   - 将旧工具包保存在安全的地方，并记下它对应哪些备份。新的加密密钥不适用于您迄今为止创建的备份。
4. 选择 **Next**。
   - 结果：**New encryption key** 步骤会显示您的新密钥。
5. 保存新的加密密钥：在 **Download emergency kit** 旁边选择 **Download**。您也可以复制该密钥。
6. 选择 **Change encryption key**。
   - 结果：Home Assistant 会将新密钥用于所有未来的备份，并显示 **Encryption key changed**。
7. 选择 **Done**。

## 我丢失了备份加密密钥。如何找回？

如果您仍然可以访问您的 Home Assistant 实例，也许可以找回密钥。这取决于您在创建备份之后是否更改过加密密钥：

- 如果您没有更改过加密密钥，Home Assistant 仍然拥有它。
  1. 在 Home Assistant 中，前往 {% my backup title="**Settings** > **System** > **Backups**" %}。
  2. 在 **Encryption key** 卡片上，下载您的应急工具包，或者显示密钥并复制它。
     - 如果您从 Home Assistant 备份页面下载备份，Home Assistant 会在下载过程中即时解密备份。
- 如果您更改过加密密钥，Home Assistant 就不再拥有旧备份的密钥了。
  - 您需要属于该备份的加密密钥。当您下载或恢复较旧的备份时，Home Assistant 会要求提供该密钥。
  - 如果您丢失了该加密密钥，就无法恢复该备份。
  - Nabu Casa 不会存储您的加密密钥，如果密钥丢失，也无法提供解密备份的支持。

## Home Assistant 如何加密备份

Home Assistant 以 [SecureTar](https://github.com/home-assistant-libs/securetar) 格式存储备份，这是一种支持加密的开源归档格式。当前的备份使用该格式的第 3 版。它使用 XChaCha20-Poly1305 加密备份内容，并使用 Argon2id 从您的加密密钥派生密钥。第 3 版还能检测备份文件是否被更改或不完整。使用旧版本 Home Assistant 创建的备份使用 <abbr title="Advanced Encryption Standard">AES</abbr>-128 加密。您仍然可以恢复它们。

备份的某些信息不会加密，以便 Home Assistant 无需密钥即可显示。这包括备份的名称和日期，以及创建该备份的 Home Assistant 版本。
