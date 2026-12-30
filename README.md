# Mondium OpenPGP public key

## Cryptographic Identity

This repository publishes the organizational public key for **Mondium**, founding steward of Compressed Information Expression (CIE). The user ID is simply `Mondium`, with no email address.

```text
4AA6 1525 90EE 7003 5861 CB1C 1FD3 BFC8 B48E 0844
```

[Download the public key](https://raw.githubusercontent.com/cie-standard/mondium-identity/main/keys/mondium.asc) · [Inspect and verify the key](keys/README.md)

Compare the full primary fingerprint through a trusted independent channel before importing. This key carries no CIE release authorization.

The canonical address is [mondium.ai/pgp](https://mondium.ai/pgp). [cie-standard.org/pgp](https://cie-standard.org/pgp) is the mirror. Both website deployments are pending. Use the GitHub download until the sites serve the same verified file.

## Integrity checks

With Node.js 22 or later and GnuPG installed, run `node --test scripts/identity.test.mjs`. The check verifies the exact export, identity, primary and encryption keys, self-certification and subkey binding in an isolated temporary public keyring. It does not use a keyserver.
