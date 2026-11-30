CREATE DATABASE papo_do_subsolo;
USE papo_do_subsolo;

-- TABELA USUARIO
CREATE TABLE usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(30) NOT NULL UNIQUE,
    email VARCHAR(50) NOT NULL UNIQUE,
    senha VARCHAR(64) NOT NULL,
    dt_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- TABELA PERSONAGEM
CREATE TABLE personagem (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(30) NOT NULL UNIQUE
);

-- TABELA CURIOSIDADE
CREATE TABLE curiosidade (
    id INT PRIMARY KEY AUTO_INCREMENT,
    curiosidade VARCHAR(250) NOT NULL
);

-- TABELA DE RELACIONAMENTO PERSONAGEM E CURIOSIDADE
CREATE TABLE curiosidade_personagem (
    fk_personagem INT NOT NULL,
    fk_curiosidade INT NOT NULL,

    PRIMARY KEY (fk_personagem, fk_curiosidade),

    CONSTRAINT fkCuriosidadePersonagem
        FOREIGN KEY (fk_personagem)
        REFERENCES personagem(id),

    CONSTRAINT fkPersonagemCuriosidade
        FOREIGN KEY (fk_curiosidade)
        REFERENCES curiosidade(id)
);

-- TABELA ALMA
CREATE TABLE alma (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(20) NOT NULL UNIQUE
);

-- TABELA RESULTADO_QUIZ
CREATE TABLE resultado_quiz (
    id INT PRIMARY KEY AUTO_INCREMENT,
    fk_usuario INT NOT NULL,
    fk_alma INT NOT NULL,
    fk_personagem INT NOT NULL,
    
	determinacao TINYINT NOT NULL,
    paciencia TINYINT NOT NULL,
    bravura TINYINT NOT NULL,
    integridade TINYINT NOT NULL,
    perseveranca TINYINT NOT NULL,
    bondade TINYINT NOT NULL,
    justica TINYINT NOT NULL,

    CONSTRAINT fkResultadoUsuario
        FOREIGN KEY (fk_usuario)
        REFERENCES usuario(id),

    CONSTRAINT fkResultadoAlma
        FOREIGN KEY (fk_alma)
        REFERENCES alma(id),

    CONSTRAINT fkResultadoPersonagem
        FOREIGN KEY (fk_personagem)
        REFERENCES personagem(id)
);

-- TABELA COMENTARIO
CREATE TABLE comentario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    comentario VARCHAR(300) NOT NULL,
    dt_postagem DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    pk_usuario INT NOT NULL,

    CONSTRAINT fkComentarioUsuario
        FOREIGN KEY (pk_usuario)
        REFERENCES usuario(id)
);

SELECT * FROM resultado_quiz;

INSERT INTO personagem (nome) VALUES
("Toriel"),
("Sans"),
("Papyrus"),
("Undyne"),
("Alphys"),
("Mettaton"),
("Asgore"),
("Asriel");

INSERT INTO alma (nome) VALUES
("Determinação"),
("Bravura"),
("Justiça"),
("Paciência"),
("Bondade"),
("Perseverança"),
("Integridade");

-- ====== FUNÇÕES =======

DELIMITER $$
	CREATE FUNCTION inserirComentario()
    RETURNS INT
    READS SQL DATA
    BEGIN
		DECLARE ultimoID INT; -- DECLARAÇÃO DA VARIAVEL
        
		SELECT MAX(id) INTO ultimoID FROM comentario;
        
        RETURN ultimoID;
	END$$
DELIMITER ;