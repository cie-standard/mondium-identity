# Mondium OpenPGP public identity

[Mondium’s identity page](https://mondium.ai/pgp) is the canonical source. The [CIE identity page](https://cie-standard.org/pgp) mirrors the same public export. Mondium is the founding steward of Compressed Information Expression. This organizational key does not establish independent certification, authorize a CIE release or indicate that an edition has been signed.

[Download the ASCII-armored public key](mondium.asc)

| Field | Value |
| --- | --- |
| User ID | Mondium |
| Email | None |
| Primary key | Ed25519 |
| Encryption subkey | Curve25519 |
| Key ID | `1FD3BFC8B48E0844` |
| Created | December 30, 2026 |
| Primary key expires | December 29, 2028 |
| Fingerprint | `4AA6 1525 90EE 7003 5861 CB1C 1FD3 BFC8 B48E 0844` |

Machine-readable primary fingerprint

```text
4AA6152590EE70035861CB1C1FD3BFC8B48E0844
```

## Verify before importing

Download and inspect the certificate with GnuPG.

```sh
curl -fsSLo mondium.asc https://mondium.ai/pgp.asc
gpg --show-keys --fingerprint mondium.asc
```

Check the user ID and compare all 40 characters of the primary fingerprint with the published value and an independently authenticated copy obtained through a trusted channel. The self-signatures bind the identity and encryption subkey to the primary key. They cannot independently establish corporate ownership. Stop if any value differs, the key has expired or been revoked, or the identity cannot be confirmed.

Only after verification, import the key.

```sh
gpg --import mondium.asc
```

## File integrity

The exact 616-byte ASCII-armored export, including the final line feed, has this SHA-256 digest.

```text
e8727a8cee44c2a4b20bee83ae4825f7455b8c9223967f5461e03941c972c80e
```

This digest helps detect changed file bytes. Confirm the primary fingerprint independently before trusting the key.

[Public GitHub copy](https://github.com/cie-standard/mondium-identity/blob/main/keys/mondium.asc) · [Raw public key](https://raw.githubusercontent.com/cie-standard/mondium-identity/main/keys/mondium.asc)

While the website deployments are pending, use the raw GitHub copy. A response containing HTML is not a key. Stop if GnuPG cannot read the file or the digest differs.
