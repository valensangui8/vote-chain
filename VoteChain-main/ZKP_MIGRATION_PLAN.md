# Plan de Migración: MetaMask → Zero-Knowledge Proofs

## 🎯 Objetivo
Reemplazar la autenticación y votación basada en MetaMask por un sistema que use Zero-Knowledge Proofs (ZKP) para:
- ✅ Eliminar la dependencia de MetaMask
- ✅ Votación completamente anónima
- ✅ Verificación de elegibilidad sin revelar identidad
- ✅ Mejor experiencia de usuario (sin necesidad de wallet)

## 📋 Opciones de Implementación

### **Opción A: Semaphore (Recomendada)**
**Protocolo:** Semaphore de Privacy & Scaling Explorations (Ethereum Foundation)

**Ventajas:**
- ✅ Votación 100% anónima
- ✅ Verifica elegibilidad sin revelar quién votó
- ✅ Previene doble voto
- ✅ Compatible con Ethereum/Polígono/Scroll
- ✅ SDK disponible para React

**Componentes necesarios:**
1. **Semaphore SDK** (`@semaphore-protocol/contracts`, `@semaphore-protocol/identity`, `@semaphore-protocol/data`)
2. **Contratos inteligentes de Semaphore** (para grupos y verificación)
3. **Identity Commitment** (identidad anónima generada en cliente)
4. **Signal** (voto encriptado con ZKP)

**Flujo propuesto:**
```
1. Usuario se autentica con Privy (Google/Email) → Obtiene wallet encriptada
2. Organizador invita usuario → Crea identity commitment
3. Usuario genera ZKP de elegibilidad (sin revelar identidad)
4. Voto se registra en blockchain como signal anónimo
5. Resultados verificables pero identidades ocultas
```

---

### **Opción B: Privy + ZKP Simple**
**Servicio:** Privy (wallet abstraction)

**Ventajas:**
- ✅ No requiere MetaMask
- ✅ Login social (Google, Email, SMS)
- ✅ Wallets gestionadas automáticamente
- ✅ Menos complejidad que Semaphore

**Limitaciones:**
- ⚠️ Votos no son completamente anónimos (aunque Privy puede ocultar addresses)
- ⚠️ Requiere confiar en Privy como intermediario

---

### **Opción C: Híbrida (MetaMask + Semaphore)**
**Enfoque:** Mantener MetaMask pero añadir ZKP solo para votar

**Ventajas:**
- ✅ Cambios menores al código existente
- ✅ Añade privacidad al voto
- ✅ Mantiene la infraestructura actual

**Limitaciones:**
- ⚠️ Sigue requiriendo MetaMask
- ⚠️ No elimina completamente la fricción de wallet

---

## 🏗️ Arquitectura Propuesta (Opción A - Semaphore)

### **1. Autenticación (Sin MetaMask)**
```
Usuario → Privy Login (Google/Email) → Wallet encriptada generada
```

**Cambios en `Login.jsx`:**
- Eliminar `window.ethereum`
- Integrar Privy SDK
- Generar `SemaphoreIdentity` después del login

### **2. Registro de Votantes**
```
Organizador → Invita emails → Usuario genera Identity Commitment → Se registra en grupo Semaphore
```

**Cambios en `Organizer.js`:**
- Crear grupo Semaphore por elección
- Guardar `identityCommitment` en lugar de wallet address
- Usuario genera commitment localmente (nunca se envía a servidor)

### **3. Proceso de Voto**
```
Usuario → Genera ZKP (prueba de pertenencia al grupo) → Voto anónimo → Verificación on-chain
```

**Cambios en `Vote.js`:**
- Generar prueba Semaphore
- Enviar signal (voto) + ZKP
- Contrato verifica ZKP y registra voto

### **4. Contrato Inteligente**
**Nuevo contrato Semaphore:**
```solidity
import "@semaphore-protocol/contracts/interfaces/ISemaphore.sol";

contract VotingSemaphore {
    ISemaphore public semaphore;
    uint256 public groupId;
    mapping(uint256 => bool) public nullifiers; // Previene doble voto
    
    function vote(
        uint256 signal, // candidato
        uint256 nullifierHash,
        uint256 externalNullifier,
        uint256[8] calldata proof // ZKP
    ) external {
        require(!nullifiers[nullifierHash], "Already voted");
        semaphore.verifyProof(groupId, signal, nullifierHash, externalNullifier, proof);
        nullifiers[nullifierHash] = true;
        // Registrar voto...
    }
}
```

---

## 📦 Dependencias Necesarias

```json
{
  "@privy-io/react-auth": "^1.0.0",
  "@semaphore-protocol/contracts": "^4.0.0",
  "@semaphore-protocol/identity": "^4.0.0",
  "@semaphore-protocol/data": "^4.0.0",
  "@semaphore-protocol/group": "^4.0.0",
  "snarkjs": "^0.7.0"
}
```

---

## 🔄 Cambios en la Base de Datos

### **Tabla `users`:**
```sql
ALTER TABLE users 
ADD COLUMN identity_commitment TEXT,
ADD COLUMN privy_user_id TEXT;
-- Mantener wallet para compatibilidad temporal
```

### **Tabla `elections`:**
```sql
ALTER TABLE elections
ADD COLUMN semaphore_group_id INTEGER,
ADD COLUMN semaphore_contract_address TEXT;
```

### **Tabla `voters`:**
```sql
-- Mantener user_id, pero el voto será anónimo
-- identity_commitment se almacena solo en cliente
```

---

## ⚠️ Consideraciones Importantes

1. **Privacidad del Identity Commitment:**
   - ⚠️ NO almacenar `identityCommitment` en Supabase (solo en cliente)
   - ✅ Usuario debe guardar su clave privada (backup)

2. **Escalabilidad:**
   - Semaphore requiere circuitos ZKP (groth16)
   - Generar pruebas puede tardar 2-5 segundos
   - Considerar usar testnet primero (Sepolia, Mumbai)

3. **Costo de Gas:**
   - Verificar ZKP en-chain cuesta ~200k-300k gas
   - Más caro que voto simple, pero ofrece privacidad

4. **Mantenimiento:**
   - Semaphore es relativamente nuevo
   - Documentación activa pero puede cambiar

---

## 🚀 Pasos de Implementación

### **Fase 1: Setup (Semana 1)**
- [ ] Instalar dependencias Semaphore y Privy
- [ ] Configurar Privy account
- [ ] Crear nuevo contrato Semaphore
- [ ] Deploy contrato a testnet

### **Fase 2: Autenticación (Semana 1-2)**
- [ ] Reemplazar Login.jsx con Privy
- [ ] Integrar generación de SemaphoreIdentity
- [ ] Actualizar Dashboard para usar Privy user

### **Fase 3: Gestión de Grupos (Semana 2)**
- [ ] Modificar Organizer.js para crear grupos Semaphore
- [ ] Implementar registro de identity commitments
- [ ] Testing con múltiples usuarios

### **Fase 4: Votación (Semana 3)**
- [ ] Modificar Vote.js para generar ZKP
- [ ] Integrar verificación on-chain
- [ ] Testing end-to-end

### **Fase 5: UI/UX (Semana 3-4)**
- [ ] Actualizar tutoriales (eliminar MetaMask)
- [ ] Mejorar feedback durante generación de ZKP
- [ ] Documentación para usuarios

---

## 📚 Recursos

- **Semaphore Docs:** https://semaphore.appliedzkp.org/
- **Privy Docs:** https://docs.privy.io/
- **Semaphore SDK:** https://github.com/semaphore-protocol/semaphore
- **Ejemplo Semaphore Voting:** https://github.com/semaphore-protocol/boilerplate

---

## ❓ Decisión Necesaria

**¿Qué opción prefieres implementar?**
1. **Opción A** (Semaphore completo) - Máxima privacidad
2. **Opción B** (Privy simple) - Más fácil, menos privacidad
3. **Opción C** (Híbrida) - Cambios mínimos

Una vez decidido, puedo comenzar con la implementación paso a paso.

