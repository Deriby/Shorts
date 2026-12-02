# Super Mario World · efeitos sonoros

O banco contém 78 arquivos WAV do pacote SNES enviado pelo usuário. Cada linha traz o arquivo original, a duração medida, a categoria principal, uma categoria complementar, o timbre e possíveis usos na edição. Os WAVs foram preservados byte a byte. [Pacote recebido](https://drive.google.com/file/d/1QFT0PKx7sva3rUGB5Y8O5S7mV2MRXJAH/view)

- [Catálogo JSON](catalogo.json)
- [Catálogo SQLite](catalogo.sqlite3)
- [Arquivos WAV](arquivos/)

As categorias disponíveis incluem aparecimento, comico, desaparecimento, descoberta, erro, golpe, impacto, interface, movimento, pulo, recompensa, surpresa, transformacao, transicao. O campo `ataque_ms` estima a primeira janela de 5 ms com energia audível. Use o ataque para alinhar o som ao quadro do evento e acerte o volume na mixagem da narração.

```sql
SELECT e.caminho, e.duracao_s, e.ataque_ms, e.aplicacoes
FROM efeitos e JOIN categorias c ON c.efeito_id = e.id
WHERE c.categoria = 'transicao'
ORDER BY e.duracao_s;
```
