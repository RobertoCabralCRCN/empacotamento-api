-- Query to find professors assigned to more than one sala

SELECT professor_id, COUNT(DISTINCT sala_id) AS total_salas
FROM professores_salas
GROUP BY professor_id
HAVING COUNT(DISTINCT sala_id) > 1;



-- Query to find salas assigned to more than one professor
SELECT sala_id, COUNT(DISTINCT professor_id) AS total_professores
FROM professores_salas
GROUP BY sala_id
HAVING COUNT(DISTINCT professor_id) > 1;